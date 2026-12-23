import { Pie } from "react-chartjs-2";

export default function ResultPieChart({students, darkMode}){
  const passStudents = students.filter((s) => s.marks >= 45).length;

  const arrearStudents = students.filter((s) => s.marks < 45).length;

  const absentStudents = students.filter((s) => s.attendance  < 75).length;

  const options ={
    plugins : {
      legend : {
        labels : {
          font : {
            size : 13
          },
          color : darkMode ? 'white' : 'black'
        }
      }
    }
  }

  const data = {
    labels : ['Pass', 'Arrear', 'Absent'],
    datasets : [
      {
        data : [passStudents, arrearStudents, absentStudents],
        backgroundColor : ['#00eeb2', 'red', '#0f8bff'],
        borderWidth : 1,
        borderColor : 'white'
      }
    ]
  }

  return <Pie data={data} options={options} />
}