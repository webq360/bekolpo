"use client";

import { useState } from "react";
import { HelpCircle, Search, MessageSquare, Send, CheckCircle2, Clock } from "lucide-react";

interface QAItem {
  id: string;
  productName: string;
  customerName: string;
  date: string;
  question: string;
  answer?: string;
  answeredDate?: string;
  status: "unanswered" | "answered";
}

const mockQuestions: QAItem[] = [
  {
    id: "1",
    productName: "Premium Wireless Noise-Cancelling Headphones",
    customerName: "Farhan K.",
    date: "3 hours ago",
    question: "Is this eligible for official brand warranty in Bangladesh?",
    status: "unanswered",
  },
  {
    id: "2",
    productName: "Men's Slim Fit Casual Shirt",
    customerName: "Tariqul Alam",
    date: "Yesterday",
    question: "If the size doesn't fit properly, can I exchange for XL size?",
    status: "unanswered",
  },
  {
    id: "3",
    productName: "Wireless Bluetooth Earbuds Pro",
    customerName: "Anisur Rahman",
    date: "2 days ago",
    question: "Does the package include extra silicone replacement ear-tips?",
    answer: "Yes, it includes Small, Medium, and Large silicone tips inside the retail box.",
    answeredDate: "1 day ago",
    status: "answered",
  },
];

export default function SellerQAPage() {
  const [filterStatus, setFilterStatus] = useState<"all" | "unanswered" | "answered">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [replyId, setReplyId] = useState<string | null>(null);
  const [answerInput, setAnswerInput] = useState("");

  const filteredQA = mockQuestions.filter((item) => {
    const matchesStatus = filterStatus === "all" ? true : item.status === filterStatus;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const unansweredCount = mockQuestions.filter((q) => q.status === "unanswered").length;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Product Q&A / FAQ</h2>
          <p className="text-xs text-gray-500">
            Answer pre-purchase buyer questions promptly to build trust and boost store conversion rates.
          </p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search questions or products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500 w-52 sm:w-64"
          />
        </div>
      </div>

      {/* Overview Banner */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-[#009ac7] flex items-center justify-center shrink-0">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Pre-Sale Inquiries</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Customers asking questions are 70% more likely to buy when replied within 2 hours.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {unansweredCount > 0 ? (
            <span className="px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-700 font-semibold text-xs border border-amber-200">
              {unansweredCount} Unanswered Inquiry
            </span>
          ) : (
            <span className="px-3.5 py-1.5 rounded-full bg-green-50 text-green-700 font-semibold text-xs border border-green-200">
              All Questions Answered
            </span>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {[
          { id: "all", label: "All Questions", count: mockQuestions.length },
          { id: "unanswered", label: "Unanswered", count: unansweredCount },
          { id: "answered", label: "Answered", count: mockQuestions.length - unansweredCount },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterStatus(tab.id as any)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer shrink-0 flex items-center gap-1.5 ${
              filterStatus === tab.id
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                filterStatus === tab.id ? "bg-white/20 text-white" : "bg-gray-100 text-gray-600"
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Questions List */}
      <div className="space-y-3">
        {filteredQA.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-2xl border border-gray-100 text-gray-400 text-xs">
            No questions found under this category.
          </div>
        ) : (
          filteredQA.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs space-y-3 transition hover:border-cyan-100"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-md font-bold text-[10px] uppercase ${
                        item.status === "unanswered"
                          ? "bg-amber-50 text-amber-700 border border-amber-200"
                          : "bg-green-50 text-green-700 border border-green-200"
                      }`}
                    >
                      {item.status}
                    </span>
                    <span className="text-xs font-bold text-gray-900">{item.question}</span>
                  </div>
                  <div className="text-[11px] text-gray-500">
                    Product: <span className="font-semibold text-cyan-700">{item.productName}</span> • Asked by {item.customerName} ({item.date})
                  </div>
                </div>

                {item.status === "unanswered" && replyId !== item.id && (
                  <button
                    onClick={() => {
                      setReplyId(item.id);
                      setAnswerInput("");
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-xs transition cursor-pointer shrink-0"
                  >
                    Reply Answer
                  </button>
                )}
              </div>

              {/* Answer content */}
              {item.answer && (
                <div className="pl-3.5 py-2 border-l-2 border-[#009ac7] bg-[#f8fafc] rounded-r-xl text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#0c2f3b] text-[11px]">Seller Answer:</span>
                    <span className="text-[10px] text-gray-400">{item.answeredDate}</span>
                  </div>
                  <p className="text-gray-700 leading-relaxed font-normal">{item.answer}</p>
                </div>
              )}

              {/* Inline Reply Box for unanswered */}
              {replyId === item.id && (
                <div className="pt-2 space-y-2">
                  <textarea
                    rows={2}
                    placeholder="Type your official response to this buyer..."
                    value={answerInput}
                    onChange={(e) => setAnswerInput(e.target.value)}
                    className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setReplyId(null);
                        setAnswerInput("");
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold transition"
                    >
                      Submit Answer
                    </button>
                    <button
                      onClick={() => setReplyId(null)}
                      className="px-3.5 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-semibold transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

