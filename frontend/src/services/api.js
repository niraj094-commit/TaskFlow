export const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export async  function getTasks(){
    const token=localStorage.getItem("token");

    const response=await fetch(`${API_URL}/tasks`,{
        method:"GET",
        headers:{
            Authorization:`Bearer ${token}`,
        },
    });

    const data=await response.json();

    if(!response.ok){
        throw new Error(data.message || "Failed to fetch tasks");
    }

    return data;
}

export async function createTasks(taskData){
    const token=localStorage.getItem("token");


    const response=await fetch(`${API_URL}/tasks`,{
        method:"POST",
        headers:{
            "Content-Type":"application/json",
            Authorization:`Bearer ${token}`,
        },
        body:JSON.stringify(taskData),
    });

    const data =await response.json();

    if(!response.ok){
        throw new Error(data.message || "Failed to create Task");
    }

    return data;

}

export async function updateTask(TaskId,updates) {
    const token=localStorage.getItem("token");

    const response=await fetch(`${API_URL}/tasks/${TaskId}`,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json",
            Authorization:`Bearer ${token}`,
        },
        body:JSON.stringify(updates),
    });

    const data =await response.json();

    if(!response.ok){
        throw new Error(data.message || "Failed to update task");
    }

    return data;
    
}

export async function deleteTask(TaskId, updates) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/tasks/${TaskId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to delete task");
    }

    return data;

}

export async function getProfile() {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/auth/me`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch profile");
    }

    return data;
}


export async function updateProfile(profileData) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/auth/me`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profileData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to update profile");
    }

    return data;
}

export async function changePassword(passwordData) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/auth/change-password`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(passwordData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to change password");
    }

    return data;
}