import { memo } from "react";
import StudentView from "@/components/student-view/StudentView";
import { useStudent } from "@/api/hooks/useStudent";

const All = () => {
  const { getStudents } = useStudent()
  const { data } = getStudents()

  return (
    <div>
      <StudentView data={data} />
    </div>
  );
};

export default memo(All);
