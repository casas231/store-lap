"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

export default function Chat() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([{ role: "model", text: "Xin chào! Chúng tôi có thể giúp gì cho bạn?" }]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, open]);

    async function send() {
        const text = input.trim();
        if (!text || loading) return;

        const next = [...messages, { role: "user", text }];
        setMessages(next);
        setInput("");
        setLoading(true);

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/chat`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: next }),
            });
            if (!response.ok) throw new Error("Request failed");

            const data = await response.json();
            setMessages([...next, { role: "model", text: data.reply || "Không có phản hồi." }]);
        } catch {
            setMessages([...next, { role: "model", text: "Đã có lỗi xảy ra, vui lòng thử lại sau." }]);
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
                        <Image
                            src="/images/chat_logo.png"
                            alt="Logo shop"
                            width={32}
                            height={32}
                        />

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
                        {messages.map((m, i) => (
                            <div key={i} className={`d-flex mb-2 ${m.role === "user" ? "justify-content-end" : ""}`}>
                                <span
                                    className={`px-3 py-2 rounded ${m.role === "user" ? "bg-primary text-white" : "bg-body-secondary"}`}
                                >
                                    {m.text}
                                </span>
                            </div>
                        ))}
                        {loading && <div className="text-muted small">Đang trả lời...</div>}
                        <div ref={bottomRef} />
                    </div>

                    <div className="card-footer p-2 d-flex gap-2">
                        <input
                            className="form-control"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && send()}
                            placeholder="Nhập nội dung..."
                        />
                        <button className="btn btn-primary" onClick={send} disabled={loading}>
                            Gửi
                        </button>
                    </div>
                </div>
            )}

            <button
                type="button"
                className="rounded-circle position-fixed bottom-0 end-0 m-4 shadow p-0 border-0 bg-white overflow-hidden"
                style={{ width: 56, height: 56, zIndex: 1050 }}
                onClick={() => setOpen(!open)}
                aria-label="Mở chatbot"
            >
                <Image src="/images/chat.png" alt="Chat" width={56} height={56} className="d-block object-fit-cover" />
            </button>
        </div>
    );
}
