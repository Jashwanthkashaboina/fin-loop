import { Bar } from "react-chartjs-2";
import { options } from "./ChartConfig";

export function VerticalGraph({ data }) {
  return <Bar options={options} data={data} />;
}
