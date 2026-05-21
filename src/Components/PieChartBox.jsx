import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Nike", value: 28 },
  { name: "Adidas", value: 22 },
  { name: "Puma", value: 18 },
  { name: "Apple", value: 15 },
  { name: "Others", value: 17 },
];

const COLORS = ["#6366f1", "#a855f7", "#3b82f6", "#f59e0b", "#9ca3af"];

function PieChartBox() {
  return (
    <div style={{ width: "100%", height: 220 }}>

      <ResponsiveContainer>

        <PieChart>

          <Pie
            data={data}
            innerRadius={50}
            outerRadius={80}
            dataKey="value"
            label={({ name, percent }) =>
              `${name} ${(percent * 100).toFixed(0)}%`
            }
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}

export default PieChartBox;