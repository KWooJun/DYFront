"use client";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

// 가데이터 - 0시~8시 (30분 간격)
const MOCK_DATA = [
    { time: "0시", value: 220 },
    { time: "0시30분", value: 215 },
    { time: "1시", value: 210 },
    { time: "1시30분", value: 205 },
    { time: "2시", value: 200 },
    { time: "2시30분", value: 198 },
    { time: "3시", value: 195 },
    { time: "3시30분", value: 193 },
    { time: "4시", value: 190 },
    { time: "4시30분", value: 192 },
    { time: "5시", value: 198 },
    { time: "5시30분", value: 210 },
    { time: "6시", value: 230 },
    { time: "6시30분", value: 280 },
    { time: "7시", value: 380 },
    { time: "7시30분", value: 560 },
    { time: "8시", value: 780 },
];

// X축에 표시할 레이블 (정시만)
const X_TICKS = ["0시", "1시", "2시", "3시", "4시", "5시", "6시", "7시", "8시"];

const totalUsage = MOCK_DATA.reduce((sum, d) => sum + d.value * 0.5, 0); // 30분 간격이므로 *0.5
const avgUsage = Math.round(totalUsage / (MOCK_DATA.length * 0.5));
const maxUsage = Math.max(...MOCK_DATA.map((d) => d.value));

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div
                style={{
                    background: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "6px",
                    padding: "8px 12px",
                    fontSize: "12px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                }}
            >
                <div style={{ color: "#6b7280", marginBottom: "2px" }}>{label}</div>
                <div style={{ color: "#3b82f6", fontWeight: 700 }}>
                    {payload[0].value.toLocaleString()} kWh
                </div>
            </div>
        );
    }
    return null;
};

export default function RealtimeEnergyChart() {
    const today = new Date().toISOString().split("T")[0]; // 2026-03-10 형식

    return (
        <div style={{ padding: "0", fontFamily: "'Pretendard', 'Apple SD Gothic Neo', sans-serif" }}>
            {/* 타이틀 */}
            <div
                style={{
                    fontSize: "13px",
                    color: "#6b7280",
                    marginBottom: "16px",
                    paddingBottom: "12px",
                    borderBottom: "1px solid #e5e7eb",
                }}
            >
                전기에너지 &gt; 종합전력사용량정보
            </div>

            {/* 날짜 배지 */}
            <div style={{ marginBottom: "20px" }}>
        <span
            style={{
                display: "inline-block",
                background: "#dcfce7",
                color: "#16a34a",
                fontWeight: 700,
                fontSize: "14px",
                padding: "6px 14px",
                borderRadius: "6px",
            }}
        >
          {today}
        </span>
            </div>

            {/* 차트 */}
            <div style={{ width: "100%", height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={MOCK_DATA}
                        margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
                    >
                        <CartesianGrid strokeDasharray="" stroke="#f3f4f6" vertical={false} />
                        <XAxis
                            dataKey="time"
                            ticks={X_TICKS}
                            tick={{ fontSize: 12, fill: "#9ca3af" }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            domain={[0, 1200]}
                            ticks={[0, 250, 500, 750, 1000]}
                            tick={{ fontSize: 12, fill: "#9ca3af" }}
                            axisLine={false}
                            tickLine={false}
                            width={40}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke="#3b82f6"
                            strokeWidth={2}
                            dot={false}
                            activeDot={{ r: 4, fill: "#3b82f6", strokeWidth: 0 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* 하단 통계 */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    borderTop: "1px solid #f3f4f6",
                    paddingTop: "20px",
                    marginTop: "8px",
                }}
            >
                {[
                    { label: "총 사용량", value: totalUsage.toLocaleString("ko-KR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), unit: "kWh" },
                    { label: "평균 사용량", value: avgUsage.toLocaleString("ko-KR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), unit: "kWh" },
                    { label: "최대 사용량", value: maxUsage.toLocaleString("ko-KR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), unit: "kWh" },
                ].map((stat) => (
                    <div key={stat.label} style={{ textAlign: "center" }}>
                        <div style={{ fontSize: "12px", color: "#9ca3af", marginBottom: "6px" }}>
                            {stat.label}
                        </div>
                        <div style={{ fontSize: "18px", fontWeight: 700, color: "#111827" }}>
                            {stat.value}{" "}
                            <span style={{ fontSize: "12px", fontWeight: 400, color: "#6b7280" }}>
                {stat.unit}
              </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}