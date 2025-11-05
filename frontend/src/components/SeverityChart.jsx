import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

export default function SeverityChart({ complaints }) {
  const data = [
    { name: "High", value: complaints.filter((c) => c.severity === "High").length },
    { name: "Medium", value: complaints.filter((c) => c.severity === "Medium").length },
    { name: "Low", value: complaints.filter((c) => c.severity === "Low").length },
  ];

  const COLORS = ["#ef4444", "#f59e0b", "#10b981"];

  return (
    <div className="bg-white rounded-xl shadow-md p-4 mt-4 w-full max-w-md mx-auto">
      <h3 className="font-semibold text-gray-800 text-center mb-2">
        Complaints by Severity
      </h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
