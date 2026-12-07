import "./Dashboard.css";
import {useState,useEffect} from "react";
import { getTasks,createTasks,updateTask,deleteTask } from "../services/api";
//import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";


function Dashboard(){
    const [tasks,setTasks]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("medium");

    const [editingTaskId, setEditingTaskId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");
    const [editPriority, setEditPriority] = useState("medium");
    const [statusFilter, setStatusFilter] = useState("all");
    const [searchTerm,setSearchTerm]=useState("");
    const [dueDate,setDueDate]=useState("");

    //const navigate = useNavigate();

    function handleLogout() {
        localStorage.removeItem("token");
        navigate("/login");
    }

    async function handleCreateTask(e) {
        e.preventDefault();


        try{
            const taskData={
                title,
                description,
                priority,
                dueDate:dueDate ||undefined,
            };
            
            await createTasks(taskData);

            const data=await getTasks();
            setTasks(data.tasks);

            setTitle("");
            setDescription("");
            setPriority("medium");
            setDueDate("");

            toast.success("Task created successfully!");
        }catch(error){
            toast.error(error.message);
        }
    }

    async function handleCompleteTask(taskId){
        try{
            await updateTask(taskId,{
                status:"completed"
            });

            const data =await getTasks();
            setTasks(data.tasks);
        }catch(error){
            toast.error(error.message);
        }
    }

    async function handleDeleteTask(taskId) {
        const confirmDelete=window.confirm(
            "Are you sure  you want to delete this task?"
        );

        if(!confirmDelete) return ;

        try{
            await deleteTask(taskId);
            toast.success("Task deleted successfully!");

            const data=await getTasks();
            setTasks(data.tasks);
        }catch(error){
            toast.error(error.message);
        }
        
    }

    useEffect(()=>{
        async function fetchTasks(){
            try{
                const data=await getTasks();

                setTasks(data.tasks);
            }catch(err){
                toast.error(err.message);
            }finally{
                setLoading(false);
            }
        }

        fetchTasks();
    },[]);

    if(loading){
        return <h2>Loading Tasks...</h2>;
    }

    if(error){
        return <h2>Error:{error}</h2>;
    }
    

    function handleEditClick(task) {
        setEditingTaskId(task._id);
        setEditTitle(task.title);
        setEditDescription(task.description || "");
        setEditPriority(task.priority);
    }

    async function handleUpdateTask(e) {
        e.preventDefault();

        try {
            await updateTask(editingTaskId, {
                title: editTitle,
                description: editDescription,
                priority: editPriority
            });

            const data = await getTasks();
            setTasks(data.tasks);

            setEditingTaskId(null);

            toast.error("Task updated successfully!");

        } catch (error) {
            toast.error(error.message);
        }
    }

    const filteredTasks = tasks.filter((task) => {
        const matchesStatus=
            statusFilter==="all" || task.status===statusFilter;

        const matchesSearch=
            task.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
            (task.description || "").toLowerCase().includes(searchTerm.toLowerCase());

        return matchesStatus && matchesSearch;
    });

    async function handleStartTask(taskId) {
        try{
            await updateTask(taskId,{
                status:"in-progress"
            });

            const data= await getTasks();
            setTasks(data.tasks);
        }catch(eroor){
            toast.error(error.message);
        }
        
    }

    const totalTasks = tasks.length;

    const pendingTasks = tasks.filter(
        (task) => task.status === "pending"
    ).length;

    const inProgressTasks = tasks.filter(
        (task) => task.status === "in-progress"
    ).length;

    const completedTasks = tasks.filter(
        (task) => task.status === "completed"
    ).length;

    const today = new Date();

    const todayString =
        `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;


    const completionPercentage=
        totalTasks===0
        ?0:Math.round((completedTasks/totalTasks)*100);


    return (
        <>
            {/* Navigation Bar */}
            <Navbar />

            <div className="dashboard-container">

                <div className="dashboard-header">
                    <div>
                        <h1>Dashboard</h1>
                        <p>Manage your tasks and stay productive.</p>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="summary-cards">

                    <div className="summary-card">
                        <h3>Total Tasks</h3>
                        <p>{totalTasks}</p>
                    </div>

                    <div className="summary-card">
                        <h3>Pending</h3>
                        <p>{pendingTasks}</p>
                    </div>

                    <div className="summary-card">
                        <h3>In Progress</h3>
                        <p>{inProgressTasks}</p>
                    </div>

                    <div className="summary-card">
                        <h3>Completed</h3>
                        <p>{completedTasks}</p>
                    </div>

                </div>

                {/* Progress Bar */}
                <div className="progress-section">
                    <div className="progress-header">
                        <h3>Task Completion Progress</h3>
                        <span>{completionPercentage}%</span>
                    </div>

                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{ width: `${completionPercentage}%` }}
                        ></div>
                    </div>

                    <p>
                        You have completed {completedTasks} out of {totalTasks} tasks.
                    </p>
                </div>

                {/* Create Task Form */}
                <h2>Create a New Task</h2>

                <form onSubmit={handleCreateTask}>
                    <input
                        type="text"
                        placeholder="Task title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />

                    <textarea
                        placeholder="Task description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <label htmlFor="dueDate">Due Date</label>

                    <input
                        type="date"
                        id="dueDate"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                    />

                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>

                    <button type="submit">Add Task</button>
                </form>

                {/* Tasks Section */}
                <h2>Your Tasks</h2>

                <input
                    type="text"
                    placeholder="Search tasks by title or description..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="task-search"
                />

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="all">All Tasks</option>
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>

                {filteredTasks.length === 0 ? (
                    <p>
                        {tasks.length === 0
                            ? "No tasks yet. Add your first task!"
                            : "No tasks found for this filter."}
                    </p>
                ) : (
                    filteredTasks.map((task) => (
                        <div key={task._id} className="Task-Card">

                            {editingTaskId === task._id ? (

                                <form onSubmit={handleUpdateTask}>
                                    <input
                                        type="text"
                                        value={editTitle}
                                        onChange={(e) => setEditTitle(e.target.value)}
                                        required
                                    />

                                    <textarea
                                        value={editDescription}
                                        onChange={(e) => setEditDescription(e.target.value)}
                                    />

                                    <select
                                        value={editPriority}
                                        onChange={(e) => setEditPriority(e.target.value)}
                                    >
                                        <option value="low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                    </select>

                                    <button type="submit">Save Changes</button>

                                    <button
                                        type="button"
                                        onClick={() => setEditingTaskId(null)}
                                    >
                                        Cancel
                                    </button>
                                </form>

                            ) : (

                                <>
                                    <h3>{task.title}</h3>
                                    <p>{task.description}</p>
                                    <p>Status: {task.status}</p>
                                    <p>Priority: {task.priority}</p>

                                    {task.dueDate &&
                                        task.status !== "completed" &&
                                        String(task.dueDate).slice(0, 10) < todayString && (
                                            <p className="overdue-label">
                                                Overdue!
                                            </p>
                                        )}

                                    <p>
                                        Due Date: {
                                            task.dueDate
                                                ? new Date(task.dueDate).toLocaleDateString("en-IN")
                                                : "Not set"
                                        }
                                    </p>

                                    <button onClick={() => handleEditClick(task)}>
                                        Edit Task
                                    </button>

                                    {task.status !== "completed" && (
                                        <button onClick={() => handleCompleteTask(task._id)}>
                                            Mark as Completed
                                        </button>
                                    )}

                                    <button onClick={() => handleDeleteTask(task._id)}>
                                        Delete Task
                                    </button>
                                </>
                            )}

                            {task.status === "pending" && (
                                <button onClick={() => handleStartTask(task._id)}>
                                    Start Task
                                </button>
                            )}

                        </div>
                    ))
                )}

            </div>
        </>
    );


}

export default Dashboard;
