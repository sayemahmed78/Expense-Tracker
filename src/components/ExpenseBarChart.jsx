import {

BarChart,
Bar,
XAxis,
YAxis,
CartesianGrid,
Tooltip

} from "recharts";

function ExpenseBarChart({data}){

return(

<BarChart

width={500}
height={300}
data={data}

>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="category"/>

<YAxis/>

<Tooltip/>

<Bar

dataKey="amount"
fill="#8884d8"

/>

</BarChart>

);

}

export default ExpenseBarChart;