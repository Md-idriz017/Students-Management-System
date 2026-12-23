import { Pie } from "react-chartjs-2";

export default function CoursePieChart({students, darkMode}){
  const courseCounts = {};

  students.forEach((stu) => {
    const course = stu.course.toUpperCase();
    courseCounts[course] = (courseCounts[course] || 0) + 1;
  });

  const data = {
    labels : Object.keys(courseCounts),
    datasets:[
      {
        data : Object.values(courseCounts),
        backgroundColor : [ 'gray','red','#4f46e5', '#16a34a', '#f59e0b', '#ef4444', 'black', 'darkblue'],
        borderColor : '#ffffff',
        hoverOffSet : 15,
        borderWidth : 1
      }
    ]
  };

  const options = {
    plugins :{
      legend : {
        position : 'top',
        labels : {
          padding : 15,
          font :{
            size :12
          },
          color : darkMode ? 'white' : 'black'
        }
      },
      tooltip:{
        callbacks: {
          label : function(context){
            const total = context.dataset.data.reduce((a,b) => a+ b, 0);
            const value = context.raw;
            const percentage = (((value/total)*100).toFixed(1));

            return `${context.label}: ${value} (${percentage}%)`;
          }
        }
      }
    }
  }

  return <Pie data={data} options={options} />
}