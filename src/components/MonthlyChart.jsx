const monthlyData = [

{
month:"Jan",
expense:1200
},
{
month:"Feb",
expense:2000
},
{
month:"Mar",
expense:1700
},
{
month:"Apr",
expense:2600
}

];

import {

LineChart,
Line,
XAxis,
YAxis,
Tooltip,
CartesianGrid

} from "recharts";

function MonthlyChart(){

return(

<LineChart

width={600}
height={300}
data={monthlyData}

>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Line

type="monotone"
dataKey="expense"
stroke="#82ca9d"

/>

</LineChart>

);

}

export default MonthlyChart;