export default function Page() {
  const equipmentData = [
    { name: "사출기", current: 1320.31, status: "가동중", daily: 4420.31 },
    { name: "CNC 가공기", current: 2320.31, status: "가동중", daily: 6420.31 },
    { name: "송풍기", current: 0.0, status: "정지", daily: 1420.31 },
  ];

  const predictionData = [
    { name: "CNC", prediction: 5000, diff: "+1,000", r2: 0.83 },
    { name: "사출기", prediction: 4000, diff: "+1,000", r2: 0.82 },
    { name: "송풍기", prediction: 3000, diff: "+1,000", r2: 0.81 },
  ];

  return (
      <div className="p-6 space-y-8">
        {/* 설비별 전력 사용량 */}
        <div>
          <h2 className="text-sm font-semibold text-gray-700 mb-3">설비별 전력 사용량</h2>
          <div className="grid grid-cols-3 gap-4">
            {equipmentData.map((item) => (
                <div key={item.name} className="border border-gray-200 rounded-lg p-5 bg-white">
                  <div className="text-sm text-gray-600 mb-2">{item.name}</div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    {item.current.toLocaleString()} kW
                  </div>
                  <div className={`text-xs font-medium mb-3 ${item.status === "가동중" ? "text-green-500" : "text-red-500"}`}>
                    {item.status}
                  </div>
                  <div className="text-xs text-gray-500">
                    금일 누적 사용량&nbsp;&nbsp;{item.daily.toLocaleString()} kW
                  </div>
                </div>
            ))}
          </div>
        </div>

        {/* 전력 사용 예측값 */}
        <div>
          <h2 className="text-sm font-semibold text-gray-700 mb-3">전력 사용 예측값</h2>
          <table className="border border-gray-200 rounded-lg text-sm text-center w-full">
            <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-3 border border-gray-200 text-gray-600 font-medium">설비명</th>
              <th className="px-6 py-3 border border-gray-200 text-gray-600 font-medium">AI 예측 전력사용량</th>
              <th className="px-6 py-3 border border-gray-200 text-gray-600 font-medium">전일대비(±)</th>
              <th className="px-6 py-3 border border-gray-200 text-gray-600 font-medium">R²</th>
            </tr>
            </thead>
            <tbody>
            {predictionData.map((item) => (
                <tr key={item.name} className="bg-white">
                  <td className="px-6 py-3 border border-gray-200 text-gray-700">{item.name}</td>
                  <td className="px-6 py-3 border border-gray-200 text-gray-700">{item.prediction.toLocaleString()}</td>
                  <td className="px-6 py-3 border border-gray-200 text-gray-700">{item.diff}</td>
                  <td className="px-6 py-3 border border-gray-200 text-gray-700">{item.r2}</td>
                </tr>
            ))}
            </tbody>
          </table>
        </div>
      </div>
  );
}