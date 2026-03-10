"use client";

import { useState, useEffect } from "react";

// 가데이터
const MOCK_DATA = [
    {
        id: 1,
        name: "CNC",
        currentKw: 310.18,
        prevDayTotal: 6994.45,
        todayCumulative: 6994.13,
        ratio: 100.0,
        status: "보통",
        updatedAt: "오전 8:53:34",
    },
    {
        id: 2,
        name: "사출기",
        currentKw: 30.18,
        prevDayTotal: 690.58,
        todayCumulative: 690.49,
        ratio: 100.0,
        status: "보통",
        updatedAt: "오전 8:53:34",
    },
    {
        id: 3,
        name: "송풍기",
        currentKw: 256.52,
        prevDayTotal: 5817.69,
        todayCumulative: 5815.53,
        ratio: 100.0,
        status: "보통",
        updatedAt: "오전 8:53:34",
    }
];

const getStatusStyle = (status: string) => {
    switch (status) {
        case "높음":
            return { color: "#ef4444", barColor: "#ef4444" };
        case "보통":
            return { color: "#f59e0b", barColor: "#f59e0b" };
        case "낮음":
            return { color: "#22c55e", barColor: "#22c55e" };
        default:
            return { color: "#6b7280", barColor: "#6b7280" };
    }
};

function EnergyCard({ data }: { data: (typeof MOCK_DATA)[0] }) {
    const statusStyle = getStatusStyle(data.status);
    const [animated, setAnimated] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setAnimated(true), 100);
        return () => clearTimeout(t);
    }, []);

    return (
        <div
            style={{
                background: "#ffffff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}
        >
            {/* 헤더 */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "15px", fontWeight: 600, color: "#111827" }}>
          {data.name}
        </span>
                <span style={{ fontSize: "13px", fontWeight: 600, color: statusStyle.color }}>
          {data.status}
        </span>
            </div>

            {/* 현재 사용량 */}
            <div>
                <div style={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
          <span style={{ fontSize: "32px", fontWeight: 700, color: "#111827", letterSpacing: "-0.5px" }}>
            {data.currentKw.toLocaleString("ko-KR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
                    <span style={{ fontSize: "14px", color: "#6b7280", fontWeight: 500 }}>kW</span>
                </div>
                <div style={{ fontSize: "12px", color: "#9ca3af", marginTop: "2px" }}>현재 사용량</div>
            </div>

            {/* 전일/금일 박스 */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <div
                    style={{
                        background: "#eff6ff",
                        borderRadius: "6px",
                        padding: "12px 14px",
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
                        <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#3b82f6" }} />
                        <span style={{ fontSize: "11px", color: "#6b7280" }}>전일 총사용량</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: "3px" }}>
            <span style={{ fontSize: "16px", fontWeight: 700, color: "#1d4ed8" }}>
              {data.prevDayTotal.toLocaleString("ko-KR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
                        <span style={{ fontSize: "11px", color: "#6b7280" }}>kWh</span>
                    </div>
                </div>

                <div
                    style={{
                        background: "#f0fdf4",
                        borderRadius: "6px",
                        padding: "12px 14px",
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
                        <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22c55e" }} />
                        <span style={{ fontSize: "11px", color: "#6b7280" }}>금일 누적 사용량</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: "3px" }}>
            <span style={{ fontSize: "16px", fontWeight: 700, color: "#15803d" }}>
              {data.todayCumulative.toLocaleString("ko-KR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
                        <span style={{ fontSize: "11px", color: "#6b7280" }}>kWh</span>
                    </div>
                </div>
            </div>

            {/* 비율 바 */}
            <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                    <span style={{ fontSize: "11px", color: "#9ca3af" }}>전일 사용량 대비 금일 사용량</span>
                    <span style={{ fontSize: "11px", color: "#6b7280", fontWeight: 600 }}>{data.ratio.toFixed(1)}%</span>
                </div>
                <div
                    style={{
                        width: "100%",
                        height: "6px",
                        background: "#f3f4f6",
                        borderRadius: "3px",
                        overflow: "hidden",
                    }}
                >
                    <div
                        style={{
                            height: "100%",
                            width: animated ? `${Math.min(data.ratio, 100)}%` : "0%",
                            background: statusStyle.barColor,
                            borderRadius: "3px",
                            transition: "width 0.8s ease",
                        }}
                    />
                </div>
            </div>

            {/* 업데이트 시간 */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "4px", borderTop: "1px solid #f3f4f6" }}>
                <span style={{ fontSize: "11px", color: "#d1d5db" }}>업데이트 시간</span>
                <span style={{ fontSize: "11px", color: "#9ca3af" }}>{data.updatedAt}</span>
            </div>
        </div>
    );
}

export default function EnergyMonitoring() {
    return (
        <div style={{ padding: "0", fontFamily: "'Pretendard', 'Apple SD Gothic Neo', sans-serif" }}>
            {/* 타이틀 */}
            <div
                style={{
                    fontSize: "13px",
                    color: "#6b7280",
                    marginBottom: "20px",
                    paddingBottom: "12px",
                    borderBottom: "1px solid #e5e7eb",
                }}
            >
                전기에너지 &gt; 설비별 전력 사용량 정보조회
            </div>

            {/* 카드 그리드 */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: "16px",
                }}
            >
                {MOCK_DATA.map((item) => (
                    <EnergyCard key={item.id} data={item} />
                ))}
            </div>
        </div>
    );
}