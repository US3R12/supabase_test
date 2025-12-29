"use client";

import { supabase } from "@/lib/supabaseClient";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Task = {
  id: string;
  title: string;
};

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);

  // 🔹 edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");

  // READ
  useEffect(() => {
    let mounted = true;

    const fetchTasks = async () => {
      const { data } = await supabase
        .from("tasks")
        .select("id, title")
        .order("created_at", { ascending: false });

      if (mounted) {
        setTasks(data ?? []);
        setLoading(false);
      }
    };

    fetchTasks();
    return () => {
      mounted = false;
    };
  }, []);

  // CREATE
  const addTask = async () => {
    if (!title.trim()) return;

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data } = await supabase
      .from("tasks")
      .insert({ title, user_id: user.id })
      .select("id, title")
      .single();

    if (data) {
      setTasks((prev) => [data, ...prev]);
      setTitle("");
    }
  };

  // DELETE
  const deleteTask = async (id: string) => {
    await supabase.from("tasks").delete().eq("id", id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // UPDATE
  const saveEdit = async (id: string) => {
    if (!editTitle.trim()) return;

    await supabase
      .from("tasks")
      .update({ title: editTitle })
      .eq("id", id);

    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, title: editTitle } : t
      )
    );

    setEditingId(null);
    setEditTitle("");
  };

  if (loading) {
    return <p className="text-purple-500">Loading tasks…</p>;
  }

  return (
    <>
      <div className="flex justify-center mb-4 mt-4">
        <h2 className="text-2xl font-semibold text-purple-900">
          Your Tasks
        </h2>
      </div>

      <div className="space-y-6 max-w-4xl mx-auto mt-4">
        {/* Add task */}
        <div className="flex gap-2">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a new task..."
            className="focus-visible:ring-purple-500"
          />
          <Button
            onClick={addTask}
            className="bg-purple-500 hover:bg-purple-700"
          >
            Add
          </Button>
        </div>

        {/* Table */}
        <div className="rounded-xl border border-purple-100 bg-white shadow-sm">
          <Table>
            <TableHeader className="bg-purple-500">
              <TableRow>
                <TableHead className="text-white">
                  Task
                </TableHead>
                <TableHead className="text-right text-white">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {tasks.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={2}
                    className="text-center text-purple-500 py-8"
                  >
                    No tasks yet
                  </TableCell>
                </TableRow>
              ) : (
                tasks.map((task) => (
                  <TableRow key={task.id} className="hover:bg-purple-50">
                    <TableCell className="font-medium text-purple-900">
                      {editingId === task.id ? (
                        <Input
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="focus-visible:ring-purple-500"
                        />
                      ) : (
                        task.title
                      )}
                    </TableCell>

                    <TableCell className="text-right space-x-2">
                      {editingId === task.id ? (
                        <>
                          <Button
                            size="sm"
                            className="bg-purple-500 hover:bg-purple-700"
                            onClick={() => saveEdit(task.id)}
                          >
                            Save
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setEditingId(null)}
                          >
                            Cancel
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-purple-600 hover:text-purple-800"
                            onClick={() => {
                              setEditingId(task.id);
                              setEditTitle(task.title);
                            }}
                          >
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            className="text-white bg-purple-500 hover:bg-purple-700"
                            onClick={() => deleteTask(task.id)}
                          >
                            Delete
                          </Button>
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
