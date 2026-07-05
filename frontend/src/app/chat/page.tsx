"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  User,
  SendHorizontal,
  ThumbsUp,
  ThumbsDown,
  AlertCircle,
  ShoppingCart,
  X,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useCart } from "../components/cart/useCart";
import CartPanel from "../components/cart/CartPanel";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  isStreaming?: boolean;
  toolCall?: {
    name: string;
    status: "running" | "success" | "failed";
    details?: string;
  };
  feedback?: "up" | "down" | null;
}

export default function ChatPage() {
  const [currentUser, setCurrentUser] = useState("user123");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isBackendOnline, setIsBackendOnline] = useState<boolean | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false); // Mobile drawer state

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      text: "Hello! I'm your Secure AI Shopping Assistant. How can I help you inspect your cart, redeem discount codes, or process your checkout securely?",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const processedEventIdsRef = useRef<Set<string>>(new Set());
  const toolCallsArgsRef = useRef<Map<string, Record<string, unknown>>>(new Map());

  // Suggestions for the user to select
  const suggestions = ["Show Cart", "Apply Coupon", "Checkout"];

  const aiStatus = useMemo<"connected" | "busy" | "offline" | "retrying">(() => {
    if (isBackendOnline === null) return "retrying";
    if (isBackendOnline === false) return "offline";
    if (isTyping || (messages.length > 0 && messages[messages.length - 1].isStreaming)) return "busy";
    return "connected";
  }, [isBackendOnline, isTyping, messages]);

  const activeToolCall = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].toolCall) {
        return messages[i].toolCall;
      }
    }
    return undefined;
  }, [messages]);

  // Initialize Cart hook business logic with backend integration delegates
  const {
    cartItems,
    coupon,
    processed: cartProcessed,
    orderSummary,
    isCheckoutLoading,
    isCheckoutSuccess,
    updateQuantity,
    removeItem,
    applyCoupon,
    checkout,
    syncCart,
    applyCouponDirectly,
    checkoutDirectly,
    updateCartDirectly,
    setIsCheckoutLoading,
  } = useCart(
    currentUser,
    isBackendOnline ?? false,
    (code) => {
      handleSendMessage(`Redeem code ${code} for user ${currentUser}`);
    },
    (cartIdVal) => {
      const codeVal = coupon.status === "applied" ? (coupon.message?.includes("WELCOME50") ? "WELCOME50" : coupon.message?.includes("SUMMER20") ? "SUMMER20" : null) : null;
      if (codeVal) {
        handleSendMessage(`Process checkout for cart ${cartIdVal} for user ${currentUser} applying discount code ${codeVal}`);
      } else {
        handleSendMessage(`Process checkout for cart ${cartIdVal} for user ${currentUser}`);
      }
    }
  );

  const totalItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartId = currentUser === "user123" ? "cart_123" : currentUser === "user456" ? "cart_456" : "cart_789";

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (feedbackToast) {
      const timer = setTimeout(() => setFeedbackToast(null), 3500);
      return () => clearTimeout(timer);
    }
  }, [feedbackToast]);

  // Synchronize cart with selected user Preset, retrieve session
  useEffect(() => {
    const initSession = async () => {
      setIsTyping(true);
      setErrorMessage(null);

      try {
        const response = await fetch("/api/session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: currentUser,
            state: { preferred_language: "English", visit_count: 1 },
          }),
        });

        if (!response.ok) throw new Error("Failed to create session");

        const data = await response.json();
        setSessionId(data.id);
        setIsBackendOnline(true);
      } catch (err) {
        console.error("Backend offline check failed:", err);
        setIsBackendOnline(false);
        setErrorMessage("Python backend server is offline. Running in offline simulation mode.");
      } finally {
        setIsTyping(false);
      }
    };

    initSession();
  }, [currentUser]);

  // Sync cart state on user switcher clicks
  const handleUserChange = (userId: string) => {
    setCurrentUser(userId);
    syncCart(userId);
  };

  const handleFeedback = async (messageId: string, score: "up" | "down") => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId ? { ...msg, feedback: msg.feedback === score ? null : score } : msg
      )
    );

    const scoreValue = score === "up" ? 1.0 : 0.0;
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          score: scoreValue,
          text: `Feedback for message ${messageId}`,
          user_id: currentUser,
          session_id: sessionId || "offline-session-id",
        }),
      });

      if (!response.ok) throw new Error("Feedback API error");
      setFeedbackToast(`Feedback score ${scoreValue} submitted successfully!`);
    } catch (err) {
      console.error("Feedback submit failed:", err);
      setFeedbackToast(`Feedback recorded locally (Backend is offline).`);
    }
  };

  const handleSuggestionClick = (sug: string) => {
    if (sug === "Show Cart") {
      handleSendMessage("Show my cart");
    } else if (sug === "Apply Coupon") {
      handleSendMessage("Apply coupon WELCOME50");
    } else if (sug === "Checkout") {
      handleSendMessage("Checkout my cart");
    } else {
      handleSendMessage(sug);
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isTyping) return;

    const userMsgId = Date.now().toString();
    setMessages((prev) => [...prev, { id: userMsgId, role: "user", text: textToSend }]);
    setInputValue("");
    setIsTyping(true);

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    if (isBackendOnline === false || !sessionId) {
      setTimeout(() => {
        runSimulationResponse(textToSend);
      }, 1000);
      return;
    }

    const controller = new AbortController();
    let didTimeout = false;
    const timeoutId = setTimeout(() => {
      didTimeout = true;
      controller.abort();
    }, 30000); // 30 seconds

    let assistantMsgId = "";
    let reader: ReadableStreamDefaultReader<Uint8Array> | null = null;
    let accumulatedText = "";

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: currentUser,
          session_id: sessionId,
          new_message: { role: "user", parts: [{ text: textToSend }] },
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        if (response.status === 503) {
          throw new Error("Gemini service temporarily unavailable");
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Backend returned error: ${response.status}`);
      }

      if (!response.body) throw new Error("No response body received from stream");

      assistantMsgId = (Date.now() + 1).toString();
      setMessages((prev) => [...prev, { id: assistantMsgId, role: "assistant", text: "", isStreaming: true }]);

      reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            const trimmed = line.trim();
            if (trimmed.startsWith("data: ")) {
              const dataJson = trimmed.slice(6);
              if (dataJson === "[DONE]") continue;

              try {
                const event = JSON.parse(dataJson);

                // 1. Robustly extract text chunks
                let textChunk = "";

                if (event.content && Array.isArray(event.content.parts)) {
                  for (const part of event.content.parts) {
                    if (part && typeof part.text === "string" && part.text) {
                      textChunk += part.text;
                    }
                  }
                } else if (typeof event.content === "string" && event.content) {
                  textChunk += event.content;
                } else if (event.content && typeof event.content.text === "string" && event.content.text) {
                  textChunk += event.content.text;
                }

                if (typeof event.text === "string" && event.text) {
                  textChunk += event.text;
                }

                if (typeof event.message === "string" && event.message) {
                  textChunk += event.message;
                } else if (event.message && typeof event.message.text === "string" && event.message.text) {
                  textChunk += event.message.text;
                } else if (event.message && Array.isArray(event.message.parts)) {
                  for (const part of event.message.parts) {
                    if (part && typeof part.text === "string" && part.text) {
                      textChunk += part.text;
                    }
                  }
                }

                if (typeof event.output === "string" && event.output) {
                  textChunk += event.output;
                }

                // Support extracting errors directly inside the SSE event
                if (typeof event.errorMessage === "string" && event.errorMessage) {
                  textChunk += event.errorMessage;
                }
                if (event.error) {
                  if (typeof event.error === "string" && event.error) {
                    textChunk += event.error;
                  } else if (event.error && typeof event.error.message === "string" && event.error.message) {
                    textChunk += event.error.message;
                  }
                }

                if (textChunk) {
                  accumulatedText += textChunk;
                  setMessages((prev) =>
                    prev.map((msg) => (msg.id === assistantMsgId ? { ...msg, text: accumulatedText } : msg))
                  );
                }

                interface PartWithTool {
                  text?: string;
                  functionCall?: {
                    id?: string;
                    name?: string;
                    args?: Record<string, unknown>;
                  };
                  functionResponse?: {
                    id?: string;
                    name?: string;
                    response?: {
                      success?: boolean;
                      message?: string;
                      discount_percent?: number;
                    };
                  };
                }

                // 2. Extract function calls robustly
                const functionCalls: NonNullable<PartWithTool["functionCall"]>[] = [];
                const processPartForCall = (part: PartWithTool) => {
                  if (part && part.functionCall) {
                    functionCalls.push(part.functionCall);
                  }
                };

                if (event.content && Array.isArray(event.content.parts)) {
                  event.content.parts.forEach(processPartForCall);
                }
                if (event.message && Array.isArray(event.message.parts)) {
                  event.message.parts.forEach(processPartForCall);
                }
                if (event.content && event.content.functionCall) {
                  functionCalls.push(event.content.functionCall);
                }
                if (event.message && event.message.functionCall) {
                  functionCalls.push(event.message.functionCall);
                }
                if (event.functionCall) {
                  functionCalls.push(event.functionCall);
                }

                for (const call of functionCalls) {
                  const callId = call.id;
                  const callName = call.name;
                  const callArgs = call.args;

                  if (callId && callArgs) {
                    toolCallsArgsRef.current.set(callId, callArgs);
                  }

                  setMessages((prev) =>
                    prev.map((msg) =>
                      msg.id === assistantMsgId
                        ? {
                            ...msg,
                            toolCall: {
                              name: callName || "",
                              status: "running",
                              details: "Running tool check on server...",
                            },
                          }
                        : msg
                    )
                  );
                }

                // 3. Extract function responses robustly
                const functionResponses: NonNullable<PartWithTool["functionResponse"]>[] = [];
                const processPartForResponse = (part: PartWithTool) => {
                  if (part && part.functionResponse) {
                    functionResponses.push(part.functionResponse);
                  }
                };

                if (event.content && Array.isArray(event.content.parts)) {
                  event.content.parts.forEach(processPartForResponse);
                }
                if (event.message && Array.isArray(event.message.parts)) {
                  event.message.parts.forEach(processPartForResponse);
                }
                if (event.content && event.content.functionResponse) {
                  functionResponses.push(event.content.functionResponse);
                }
                if (event.message && event.message.functionResponse) {
                  functionResponses.push(event.message.functionResponse);
                }
                if (event.functionResponse) {
                  functionResponses.push(event.functionResponse);
                }

                for (const resp of functionResponses) {
                  const respId = resp.id;
                  const respName = resp.name;
                  const respVal = resp.response;

                  const isSuccess = respVal?.success ?? false;
                  const message = respVal?.message || "";

                  setMessages((prev) =>
                    prev.map((msg) =>
                      msg.id === assistantMsgId
                        ? {
                            ...msg,
                            toolCall: {
                              name: respName || "",
                              status: isSuccess ? "success" : "failed",
                              details: message,
                            },
                          }
                        : msg
                    )
                  );

                  // Enforce idempotency using tool call ID
                  if (respId && !processedEventIdsRef.current.has(respId)) {
                    processedEventIdsRef.current.add(respId);

                    if (respName === "redeem_discount_code") {
                      const args = toolCallsArgsRef.current.get(respId);
                      const code = (args?.code as string) || "Discount";
                      const discountPercent = respVal?.discount_percent || 0;
                      const status = isSuccess ? "applied" : (message.toLowerCase().includes("expired") ? "expired" : "invalid");
                      applyCouponDirectly(code, discountPercent, status, message);
                    } else if (respName === "process_cart_checkout") {
                      checkoutDirectly(isSuccess);
                      if (!isSuccess) {
                        setIsCheckoutLoading(false);
                      }
                    } else if (respName === "get_active_cart") {
                      if (isSuccess && respVal) {
                        const items = (respVal as Record<string, unknown>).items as { name: string; price?: number; unit_price?: number; quantity?: number }[] || [];
                        const processed = (respVal as Record<string, unknown>).processed as boolean ?? false;
                        updateCartDirectly(items, processed);
                      }
                    }
                  }
                }
              } catch (parseErr) {
                console.debug("Ignored chunk parse error:", parseErr);
              }
            }
          }
        }
      } catch (streamErr) {
        if (reader) {
          await reader.cancel().catch(() => {});
        }
        throw streamErr;
      } finally {
        if (reader) {
          reader.releaseLock();
        }
      }

      if (!accumulatedText) {
        throw new Error("No response received from the assistant. The service might be rate-limited or temporarily offline.");
      }

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMsgId
            ? {
                ...msg,
                isStreaming: false,
              }
            : msg
        )
      );
    } catch (err) {
      clearTimeout(timeoutId);
      console.error("Live streaming connection failed:", err);

      // Clean up the empty assistant message placeholder if streaming failed before completion
      if (assistantMsgId) {
        setMessages((prev) => prev.filter((msg) => msg.id !== assistantMsgId || msg.text.trim() !== ""));
      }

      const error = err as Error;
      let errorUserMessage = "";
      const errMsg = error.message ? error.message.toLowerCase() : "";

      if (didTimeout) {
        errorUserMessage = "⚠️ **Timeout**: Request timed out. Please try again.";
      } else if (error.name === "AbortError") {
        errorUserMessage = "⚠️ **Cancelled**: Request cancelled.";
      } else if (errMsg.includes("429") || errMsg.includes("rate-limit") || errMsg.includes("quota") || errMsg.includes("resourceexhausted")) {
        errorUserMessage = "⚠️ **Rate Limit**: The AI service is currently busy due to high traffic. Please try again in a few moments.";
      } else if (errMsg.includes("503") || errMsg.includes("unavailable") || errMsg.includes("overloaded")) {
        errorUserMessage = "⚠️ **Service Unavailable**: The Gemini AI engine is temporarily overloaded. Please retry shortly.";
      } else if (errMsg.includes("500") || errMsg.includes("internal server error")) {
        errorUserMessage = "⚠️ **System Error**: An internal error occurred. Rest assured, your session and cart integrity remain fully protected.";
      } else if (errMsg.includes("failed to fetch") || errMsg.includes("fetch failed") || errMsg.includes("networkerror")) {
        errorUserMessage = "⚠️ **Connection Error**: Unable to reach the secure assistant. Please check your internet connection or verify the backend is running.";
      } else {
        errorUserMessage = "⚠️ **Service Alert**: The assistant encountered an unexpected response. Please try again.";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          text: errorUserMessage,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const runSimulationResponse = (textToSend: string) => {
    setIsTyping(false);
    const assistantMsgId = (Date.now() + 1).toString();
    const lowerText = textToSend.toLowerCase();
    let replyText = "";
    let toolToCall: Message["toolCall"] = undefined;

    if (lowerText.includes("cart") && !lowerText.includes("checkout")) {
      toolToCall = { name: "get_active_cart", status: "success", details: `Fetched items in ${cartId}` };
      const itemsList = cartItems.map((item) => `- 📦 **${item.name}** (${item.quantity}x)`).join("\n");
      replyText = `[SIMULATION MODE] Your active cart contains:\n${
        itemsList || "No items (empty cart)"
      }\n\nCheckout Status: ${cartProcessed ? "✅ Checked Out" : "⏳ Pending Checkout"}.`;
    } else if (lowerText.includes("welcome50") || lowerText.includes("discount") || lowerText.includes("summer20")) {
      const code = lowerText.includes("welcome50") ? "WELCOME50" : "SUMMER20";
      toolToCall = { name: "redeem_discount_code", status: "success", details: `Validated code '${code}'` };
      replyText = `[SIMULATION MODE] Success! Code \`${code}\` validated for user \`${currentUser}\`. Apply it in the cart panel.`;
      applyCoupon(code);
    } else if (lowerText.includes("checkout")) {
      if (cartProcessed) {
        replyText = `[SIMULATION MODE] Checkout failed: Cart has already been checked out.`;
      } else {
        toolToCall = { name: "process_cart_checkout", status: "success", details: "Securing checkout details" };
        replyText = `[SIMULATION MODE] Order processed successfully for user \`${currentUser}\`! Checkout state synchronized.`;
        checkout();
      }
    } else {
      replyText = `[SIMULATION MODE] Hello! Running in offline simulation. Try typing 'What is in my cart?'`;
    }

    setMessages((prev) => [...prev, { id: assistantMsgId, role: "assistant", text: replyText, toolCall: toolToCall }]);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 160)}px`;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  const isConversationEmpty = messages.length <= 1;

  return (
    <div className="chat-layout flex-grow flex flex-col max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 h-[calc(100vh-4rem)] min-h-0 bg-slate-50 dark:bg-slate-950 transition-colors duration-200">


      {/* Backend Status Warning Banner if Offline */}
      {isBackendOnline === false && (
        <div className="mb-4 p-3.5 bg-rose-500/10 border border-rose-200 dark:border-rose-800/25 text-rose-700 dark:text-rose-300 text-sm rounded-xl flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-rose-500 dark:text-rose-400 shrink-0" />
            <span className="font-medium text-left">{errorMessage}</span>
          </div>
          <button
            onClick={() => setCurrentUser(currentUser)}
            className="text-xs bg-rose-500/20 hover:bg-rose-500/30 px-3 py-1.5 rounded-lg transition-all duration-200 font-bold whitespace-nowrap text-rose-700 dark:text-rose-300 border border-rose-300/20"
          >
            Retry Connection
          </button>
        </div>
      )}

      {/* Page Header */}
      <div className="flex justify-between items-center mb-4 shrink-0">
        <Link
          href="/"
          className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all duration-200 font-medium"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </Link>

        <div className="flex items-center gap-3">
          {/* Mobile Cart Toggle Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            aria-label="Open shopping cart drawer"
            className="relative md:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition-all duration-200"
          >
            <ShoppingCart className="w-4 h-4" />
            {totalItemsCount > 0 && (
              <motion.span
                key={totalItemsCount}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 350, damping: 12 }}
                className="absolute -top-1.5 -right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-indigo-600 px-1 text-[9px] font-extrabold text-white"
              >
                {totalItemsCount}
              </motion.span>
            )}
          </button>

          {/* Status Pill */}
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-200 ${
            isBackendOnline
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-400"
              : "bg-amber-500/10 border-amber-500/20 text-amber-700 dark:text-amber-400"
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${
              isBackendOnline ? "bg-emerald-500 animate-pulse" : "bg-amber-400 animate-pulse"
            }`}></span>
            {isBackendOnline ? "Live Agent" : "Simulated Agent"}
          </span>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="flex-grow grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 min-h-0">

        {/* Desktop Left Sidebar: User Switcher & Cart Panel */}
        <div className="hidden md:flex md:col-span-1 flex-col gap-4 overflow-y-auto pr-1 scrollbar-thin max-h-full pb-4">

          {/* Simulated User selection switcher */}
          <div className="border border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-slate-900/10 rounded-2xl p-4 backdrop-blur-md shadow-xs transition-colors duration-300">
            <h3 className="text-[9px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3.5 flex items-center gap-1.5">
              <User className="w-3 h-3 text-slate-400" />
              Simulated Customers
            </h3>
            <div className="space-y-2">
              {[
                { id: "user123", name: "Shopper John (user123)" },
                { id: "user456", name: "Gaming Dev (user456)" },
                { id: "shopper_john", name: "Super Shopper (shopper_john)" },
              ].map((user) => (
                <button
                  key={user.id}
                  onClick={() => handleUserChange(user.id)}
                  disabled={isTyping || isCheckoutLoading}
                  aria-label={`Switch simulator user to ${user.name}`}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs transition-all duration-200 flex items-center justify-between border cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500/30 ${
                    currentUser === user.id
                      ? "bg-indigo-600/10 dark:bg-indigo-600/20 border-indigo-400/80 dark:border-indigo-500/80 text-indigo-700 dark:text-indigo-200 font-extrabold"
                      : "bg-white/40 dark:bg-slate-955/40 border-slate-200/80 dark:border-slate-850 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:border-slate-350 dark:hover:border-slate-700"
                  }`}
                >
                  <span className="truncate font-medium">{user.name}</span>
                  {currentUser === user.id && (
                    <motion.div layoutId="activeUser" className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-455 shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>


          {/* Cart Panel wrapper */}
          <div className="shrink-0">
            <CartPanel
              items={cartItems}
              coupon={coupon}
              orderSummary={orderSummary}
              isCheckoutLoading={isCheckoutLoading}
              isCheckoutSuccess={isCheckoutSuccess}
              onUpdateQuantity={updateQuantity}
              onRemoveItem={removeItem}
              onApplyCoupon={applyCoupon}
              onCheckout={checkout}
              onSyncCart={() => syncCart(currentUser)}
              isBackendOnline={isBackendOnline ?? false}
              aiStatus={aiStatus}
              activeToolCall={activeToolCall}
            />
          </div>
        </div>

        {/* Right Panel: Chat Assistant Frame */}
        <div className="md:col-span-2 lg:col-span-3 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 rounded-2xl flex flex-col overflow-hidden backdrop-blur-sm shadow-sm min-h-0">

          <div className="bg-slate-50/50 dark:bg-slate-950/40 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <Bot className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" />
              <span className="text-sm font-semibold text-slate-800 dark:text-white">AI Retail Assistant</span>
            </div>
            <div className="text-xs text-slate-550 dark:text-slate-400 font-mono flex items-center gap-1.5">
              <span>Gemini Flash</span>
              <span>•</span>
              <span>ADK Agent</span>
            </div>
          </div>

          {/* Chat Messages Log */}
          <div className="flex-grow p-4 overflow-y-auto space-y-4 min-h-0 scrollbar-thin">

            <AnimatePresence>
              {isConversationEmpty && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col items-center justify-center py-8 px-4 text-center max-w-md mx-auto"
                >
                  <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 border border-indigo-100 dark:border-indigo-900/30">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-1.5">Secure AI Shopping Assistant</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Check your shopping cart, redeem discount codes (like <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded font-mono">WELCOME50</code>), and complete checkout securely.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {messages.map((msg, index) => {
              const isNew = index === messages.length - 1;
              const content = (
                <div className={`flex gap-3 items-start w-full ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                    msg.role === "user"
                      ? "bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900/30"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800"
                  }`}>
                    {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>

                  <div className="flex flex-col max-w-[80%]">
                    {msg.toolCall && (
                      <div className="mb-1.5 flex items-center gap-1.5 text-xs font-mono text-indigo-755 dark:text-indigo-300 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/40 rounded-xl px-3 py-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                        <span>Security Guard: <strong className="font-bold">{msg.toolCall.name}</strong></span>
                      </div>
                    )}

                    <div className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed border ${
                      msg.role === "user"
                        ? "bg-indigo-600 text-white rounded-tr-none border-indigo-700 font-medium"
                        : "bg-slate-100 dark:bg-slate-900/60 text-slate-800 dark:text-slate-100 rounded-tl-none border-slate-200 dark:border-slate-800/80"
                    }`}>
                      <p className="whitespace-pre-line">{msg.text}</p>
                    </div>

                    {msg.role === "assistant" && !msg.isStreaming && (
                      <div className="flex items-center gap-2 mt-1.5 ml-1 shrink-0">
                        <button
                          onClick={() => handleFeedback(msg.id, "up")}
                          aria-label="Helpful reply indicator button"
                          className={`p-1 rounded-lg transition-all duration-200 ${
                            msg.feedback === "up" ? "text-emerald-600 bg-emerald-500/10 dark:text-emerald-400" : "text-slate-405 hover:text-slate-700 dark:hover:text-slate-200"
                          }`}
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleFeedback(msg.id, "down")}
                          aria-label="Unhelpful reply indicator button"
                          className={`p-1 rounded-lg transition-all duration-200 ${
                            msg.feedback === "down" ? "text-rose-600 bg-rose-500/10 dark:text-rose-455" : "text-slate-405 hover:text-slate-700 dark:hover:text-slate-200"
                          }`}
                        >
                          <ThumbsDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );

              if (isNew) {
                return (
                  <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease: "easeOut" }}>
                    {content}
                  </motion.div>
                );
              }
              return <div key={msg.id}>{content}</div>;
            })}

            {isTyping && (
              <div className="flex items-center gap-2 text-slate-500 text-xs ml-11 py-2 shrink-0 animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: "0ms" }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: "150ms" }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: "300ms" }}></span>
                <span className="ml-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">Agent thinking</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          <div className="px-4 py-2.5 flex flex-wrap gap-2 bg-slate-50/50 dark:bg-slate-950/20 border-t border-slate-200 dark:border-slate-800/40 shrink-0">
            {suggestions.map((sug, i) => (
              <button
                key={i}
                onClick={() => handleSuggestionClick(sug)}
                disabled={isTyping || (messages.length > 0 && messages[messages.length - 1].isStreaming)}
                className="text-xs px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-850 hover:border-indigo-400 dark:hover:border-indigo-500 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300 bg-white dark:bg-slate-955 hover:bg-slate-50 dark:hover:bg-slate-900 disabled:opacity-50 disabled:pointer-events-none transition-all duration-200 font-medium shadow-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/25 cursor-pointer"
              >
                {sug}
              </button>
            ))}
          </div>

          {/* Fixed Input box */}
          <div className="p-4 bg-slate-50/50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800/80 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="flex gap-3 items-end bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-850 rounded-2xl px-4 py-2.5 shadow-xs focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/25 transition-all duration-200"
            >
              <textarea
                ref={textareaRef}
                value={inputValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                rows={1}
                disabled={isTyping || (messages.length > 0 && messages[messages.length - 1].isStreaming)}
                placeholder={isTyping ? "Please wait..." : "Ask your assistant about cart checkout..."}
                aria-label="Text message input"
                className="flex-grow bg-transparent text-sm text-slate-850 dark:text-slate-100 placeholder-slate-400 focus:outline-none resize-none max-h-36 overflow-y-auto leading-relaxed py-1 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isTyping || !inputValue.trim() || (messages.length > 0 && messages[messages.length - 1].isStreaming)}
                aria-label="Send text message"
                className="p-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-150 dark:disabled:bg-slate-900 text-white disabled:text-slate-400 dark:disabled:text-slate-500 rounded-xl transition-all duration-200 shrink-0 shadow-xs cursor-pointer disabled:pointer-events-none focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              >
                <SendHorizontal className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>


      {/* Mobile Cart Slider Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs md:hidden"
            />
            {/* Drawer Container Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full sm:w-[380px] bg-slate-50 dark:bg-slate-950 p-4 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col md:hidden"
            >
              <div className="flex justify-between items-center mb-4 shrink-0">
                <h2 className="text-sm font-extrabold text-slate-800 dark:text-white flex items-center gap-2">
                  <ShoppingCart className="w-4 h-4 text-indigo-600" />
                  Your Shopping Cart
                </h2>
                <button
                  onClick={() => setIsCartOpen(false)}
                  aria-label="Close cart drawer"
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cart contents wrapper */}
              <div className="flex-grow overflow-hidden min-h-0">
                <CartPanel
                  items={cartItems}
                  coupon={coupon}
                  orderSummary={orderSummary}
                  isCheckoutLoading={isCheckoutLoading}
                  isCheckoutSuccess={isCheckoutSuccess}
                  onUpdateQuantity={updateQuantity}
                  onRemoveItem={removeItem}
                  onApplyCoupon={applyCoupon}
                  onCheckout={checkout}
                  onSyncCart={() => syncCart(currentUser)}
                  isBackendOnline={isBackendOnline ?? false}
                  aiStatus={aiStatus}
                  activeToolCall={activeToolCall}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Feedback floating toast */}
      {feedbackToast && (
        <div className="fixed bottom-6 right-6 px-4 py-3 rounded-xl bg-slate-900 border border-emerald-500/30 text-emerald-400 text-sm shadow-2xl flex items-center gap-2 animate-bounce z-50">
          <ShieldCheck className="w-4.5 h-4.5 text-emerald-400" />
          {feedbackToast}
        </div>
      )}
    </div>
  );
}
