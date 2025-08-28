import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { api } from ".."
import type { IData } from "../../types"

export const students = "students"

export const useStudent = () => {
    const client = useQueryClient()

    const getStudents = () => useQuery({
        queryKey: [students],
        queryFn: () => api.get("/students").then(res => res.data)
    })

    const getStudentById = (id: string) => useQuery({
        queryKey: [students],
        queryFn: () => api.get(`/students/${id}`).then(res => res.data)
    })

    const createStudent = useMutation({
        mutationFn: (data: IData) => api.post("/students", data),
        onSuccess: () => {
            client.invalidateQueries({ queryKey: [students] })
        }
    })

    const deleteStudent = useMutation({
        mutationFn: (id: string | number) => api.delete(`/students/${id}`),
        onSuccess: () => {
            client.invalidateQueries({ queryKey: [students] })
        }
    })

    const updateStudentHook = useMutation({
        mutationFn: ({ id, data }: { id: string | number, data: IData }) => api.put(`/students/${id}`, data),
        onSuccess: () => {
            client.invalidateQueries({ queryKey: [students] })
        }
    })

    return { getStudents, getStudentById, createStudent, deleteStudent, updateStudentHook }
}