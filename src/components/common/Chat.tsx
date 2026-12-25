"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

type ChatMessage = { id: number; sender: "user" | "bot"; message: string };

const API = `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/chat`;
const GREETING = "Xin chào! Chúng tôi có thể giúp gì cho bạn?";

export default function Chat() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [showGreeting, setShowGreeting] = useState(false);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, open, loading]);

    async function openChat() {
        setOpen(true);
        if (loading || fetching) return;

        setFetching(true);
        setMessages([]);
        setShowGreeting(false);

        try {
            const response = await fetch(`${API}/messages`, {
                method: "GET",
                credentials: "include",
                cache: "no-store",
            });
            if (!response.ok) throw new Error("Request failed");

            const data: ChatMessage[] = await response.json();
            setMessages(data);
            setShowGreeting(data.length === 0);
        } catch {
            setMessages((prev) => prev.length > 0 ? prev :[ 
                {
                    id: -Date.now(),
                    sender: "bot",
                    message: "Không tải được tin nhắn, vui lòng thử lại.",
                },
            ]);
        } finally {
            setFetching(false);
        }
    }

    async function send() {
        const text = input.trim();
        if (!text || loading || fetching) return;

        const tempId = -Date.now();
        setMessages((prev) => [
            ...prev,
            {
                id: tempId,
                sender: "user",
                message: text,
            },
        ]);
        setInput("");
        setLoading(true);

        try {
            const response = await fetch(`${API}/send`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ message: text }),
            });
            if (!response.ok) throw new Error("Request failed");

            const data: { user: ChatMessage; bot: ChatMessage } = await response.json();
            setMessages((prev) => [...prev.filter((m) => m.id !== tempId), data.user, data.bot]);
        } catch {
            setMessages((prev) => [
                ...prev,
                {
                    id: -Date.now(),
                    sender: "bot",
                    message: "Đã có lỗi xảy ra, vui lòng thử lại sau.",
                },
            ]);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div id="chat">
            {open && (
                <div
                    className="card shadow position-fixed"
                    style={{ bottom: 0, right: 0, width: 320, maxWidth: "calc(100vw - 48px)", zIndex: 2000 }}
                >
                    <div className="card-header bg-primary d-flex align-items-center gap-2 text-white border-0 px-4 py-3">
                        <Image src="/images/chat_logo.png" alt="Logo shop" width={32} height={32} />

                        <div className="lh-sm">
                            StoreLap
                            <div className="opacity-75">Chat với chúng tôi</div>
                        </div>

                        <button
                            type="button"
                            className="btn-close btn-close-white ms-auto"
                            aria-label="Đóng"
                            onClick={() => setOpen(false)}
                        />
                    </div>

                    <div className="card-body" style={{ height: 320, overflowY: "auto" }}>
                        {fetching && <div className="text-muted small">Đang tải tin nhắn...</div>}

                        {(showGreeting ? [{ id: 0, sender: "bot", message: GREETING }, ...messages] : messages).map(
                            (m) => (
                                <div
                                    key={m.id}
                                    className={`d-flex mb-2 ${m.sender === "user" ? "justify-content-end" : ""}`}
                                >
                                    <span
                                        className={`px-3 py-2 rounded text-break ${m.sender === "user" ? "bg-primary text-white" : "bg-body-secondary"}`}
                                        style={{ maxWidth: "85%", whiteSpace: "pre-wrap" }}
                                    >
                                        {m.message}
                                    </span>
                                </div>
                            ),
                        )}

                        {loading && <div className="text-muted small">Đang trả lời...</div>}

                        <div ref={bottomRef} />
                    </div>

                    <div className="card-footer p-2 d-flex gap-2">
                        <input
                            className="form-control"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && !e.nativeEvent.isComposing && send()}
                            placeholder="Nhập nội dung..."
                        />
                        <button
                            className="btn btn-primary"
                            onClick={send}
                            disabled={loading || fetching || !input.trim()}
                        >
                            Gửi
                        </button>
                    </div>
                </div>
            )}

            <button
                type="button"
                className="rounded-circle position-fixed bottom-0 end-0 m-4 shadow p-0 border-0 bg-white overflow-hidden"
                style={{ width: 56, height: 56, zIndex: 1050 }}
                onClick={() => (open ? setOpen(false) : openChat())}
                aria-label={open ? "Đóng chatbot" : "Mở chatbot"}
            >
                <Image src="/images/chat.png" alt="Chat" width={56} height={56} className="d-block object-fit-cover" />
            </button>
        </div>
    );
}
