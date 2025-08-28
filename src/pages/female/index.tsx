import { memo } from "react";
import StudentView from "@/components/student-view/StudentView";
import { useStudent } from "@/api/hooks/useStudent";
import type { IData } from "@/types";

const Female = () => {
  const { getStudents } = useStudent()
  const { data } = getStudents()

  return (
    <div>
      <StudentView data={ data?.filter((student: IData) => student.gender === 'female')} />
    </div>
  );
};

export default memo(Female);
