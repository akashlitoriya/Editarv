import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export function useResponseErrorHandler() {
    const navigate = useNavigate();
    return (error) => {
        if (error?.response?.status === 401) {
            navigate("/login");
        } else {
            toast.error(error?.response?.data?.message || error.message || "Something went wrong");
        }
    };
}