import { addDoc, collection, onSnapshot, query, serverTimestamp, where, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { auth, db } from "../../../firebase";
import Tasks from "../Tasks/Tasks";
import useAuth from "../UseAuth/UseAuth";

export type TaskType = {
  id: string;
  title: string;
  done: boolean;
  createdAt: any;
  updatedAt?: any;
  userId: string;
};

const Home = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<TaskType[]>([]);
  const { user, loading } = useAuth();
  const [filter, setFilter] = useState<"all" | "active" | "done">("all");

  const addTask = async () => {
    if (task.trim() === "") return;
    if (!auth.currentUser) return;

    try {
      await addDoc(collection(db, "tasks"), {
        title: task,
        done: false,
        createdAt: serverTimestamp(),
        userId: auth.currentUser.uid,
      });
      setTask("");
    } catch (err) {
      console.error("Error adding task: ", err);
    }
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  const clearDoneTasks = async () => {
    const doneTasks = tasks.filter((t) => t.done);
    for (const t of doneTasks) {
      await deleteDoc(doc(db, "tasks", t.id));
    }
  };

  const resetTasks = async () => {
    for (const t of tasks) {
      await deleteDoc(doc(db, "tasks", t.id));
    }
  };

  const editTask = async (id: string, newTitle: string) => {
    const taskRef = doc(db, "tasks", id);
    await updateDoc(taskRef, {
      title: newTitle,
      updatedAt: serverTimestamp(),
    });
  };

  useEffect(() => {
    if (loading) return;
    if (!user) return;

    const q = query(collection(db, "tasks"), where("userId", "==", user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<TaskType, "id">),
      }));
      setTasks(tasksData);
    });

    return () => unsubscribe();
  }, [user, loading]);

  return (
    <div className="flex min-h-0 flex-1 items-start justify-center px-3 pt-3 pb-2 sm:px-4 sm:pt-4">
      <div className="flex max-h-full w-full max-w-md flex-col rounded-2xl bg-gray-200 px-5 shadow-[20px_20px_40px_rgba(0,0,0,0.3)] dark:bg-slate-800 dark:text-white">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 pt-4 pb-2">
          <h1 className="text-[23px] font-bold whitespace-nowrap md:text-3xl">
            <i className="fa-solid fa-calendar-check text-green-700"></i> To-Do List
          </h1>
          <p className="w-20 shrink-0 text-right text-[18px]">{tasks.length} items</p>
        </div>

        {/* Input  */}
        <div className="flex shrink-0 items-center gap-2 pb-2">
          <input
            type="text"
            placeholder="Type a task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-slate-800 dark:text-slate-200"
          />
          <button onClick={addTask} type="button" className="shrink-0 cursor-pointer rounded-2xl bg-green-700 px-5 py-2 text-white">
            Add
          </button>
        </div>

        {/* Filters */}
        <div className="flex shrink-0 flex-wrap items-center gap-2 pb-2">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setFilter("all")}
              className={`py-1 px-3 rounded-3xl cursor-pointer
      ${filter === "all"
                  ? "bg-gray-400 dark:bg-gray-600"
                  : "bg-white dark:bg-slate-800 dark:border-2 dark:border-white hover:bg-gray-400"}`}
            >
              All
            </button>

            <button
              onClick={() => setFilter("active")}
              className={`py-1 px-3 rounded-3xl cursor-pointer
      ${filter === "active"
                  ? "bg-gray-400 dark:bg-gray-600"
                  : "bg-white dark:bg-slate-800 dark:border-2 dark:border-white hover:bg-gray-400"}`}
            >
              Active
            </button>

            <button
              onClick={() => setFilter("done")}
              className={`py-1 px-3 rounded-3xl cursor-pointer
      ${filter === "done"
                  ? "bg-gray-400 dark:bg-gray-600"
                  : "bg-white dark:bg-slate-800 dark:border-2 dark:border-white hover:bg-gray-400"}`}
            >
              Done
            </button>
          </div>

          <div className="ms-auto flex flex-wrap justify-end gap-2">
            <button onClick={clearDoneTasks} className="bg-white dark:bg-slate-800 dark:border-2 dark:border-white py-1 px-3 rounded-3xl hover:bg-gray-400 cursor-pointer">
              Clear Done
            </button>
            <button onClick={resetTasks} className="bg-white dark:bg-slate-800 dark:border-2 dark:border-white py-1 px-3 rounded-3xl hover:bg-gray-400 cursor-pointer">
              Reset
            </button>
          </div>
        </div>

        {/* The list is the only part that scrolls, so the input and the filters
            stay put when the phone keyboard is open. */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-1 pb-1">
          <Tasks tasks={filteredTasks} editTask={editTask} />
        </div>

        <div className="flex shrink-0 justify-end py-2">
          <p className="text-[13px] text-gray-800 dark:text-white">Double‑click a task to edit ✏️</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
