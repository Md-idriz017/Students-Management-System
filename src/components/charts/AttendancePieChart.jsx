import { Pie } from "react-chartjs-2";

export default function AttendancePieChart({ students, darkMode }) {
  const presentStudents = students.filter((s) => s.attendance >= 75).length;

  const absentStudents = students.filter((s) => s.attendance < 75).length;

  const options = {
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: darkMode ? 'white' : 'black',
          font: {
            size: 13
          }
        }
      }
    }
  };

  const data = {
    labels: ['Present', 'Absent'],
    datasets: [
      {
        data: [presentStudents, absentStudents],
        backgroundColor: ['blue', 'red'],
        borderColor: 'white',
        borderWidth: 1
      }
    ]
  }

  return <Pie data={data} options={options} />
}
