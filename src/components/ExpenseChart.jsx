import {

PieChart,
Pie,
Cell,
Tooltip,
Legend

} from "recharts";

const COLORS = [

"#0088FE",
"#00C49F",
"#FFBB28",
"#FF8042"

];

function ExpenseChart({data}){

return(

<PieChart width={400} height={400}>

<Pie

data={data}
dataKey="amount"
nameKey="category"
outerRadius={120}
label

>

{

data.map((item,index)=>(

<Cell
key={index}
fill={COLORS[index % COLORS.length]}
/>

))

}

</Pie>

<Tooltip/>

<Legend/>

</PieChart>

);

}

export default ExpenseChart;