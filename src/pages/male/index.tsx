import { memo } from "react";
import StudentView from "@/components/student-view/StudentView";
import { useStudent } from "@/api/hooks/useStudent";
import type { IData } from "@/types";

const Male = () => {
  const { getStudents } = useStudent()
  const { data } = getStudents()

  return (
    <div>
      <StudentView data={data?.filter((student: IData) => student.gender === 'male')} />
    </div>
  );
};

export default memo(Male);
