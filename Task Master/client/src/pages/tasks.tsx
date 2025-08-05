import React, { useState, useMemo, useCallback } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/queryClient";
import { type Task } from "@shared/schema";
import { TaskCard } from "@/components/task-card";
import { AddTaskModal } from "@/components/add-task-modal";
import { TaskFilters } from "@/components/task-filters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Bell, UserCircle, ListTodo, CheckCircle2, Clock, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type TabType = "all" | "pending" | "completed";
type CategoryType = "all" | "work" | "study" | "personal";

export default function TasksPage() {
  const [activeTab, setActiveTab] = useState<TabType>("all");
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const { toast } = useToast();

  const { data: tasks = [], isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const toggleTaskMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const newStatus = status === "complete" ? "open" : "complete";
      return apiRequest("PATCH", `/api/tasks/${id}`, { status: newStatus });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update task status",
        variant: "destructive",
      });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/tasks/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({
        title: "Success",
        description: "Task deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete task",
        variant: "destructive",
      });
    },
  });

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      // Filter by tab
      if (activeTab === "pending" && task.status === "complete") return false;
      if (activeTab === "completed" && task.status === "open") return false;

      // Filter by category
      if (selectedCategory !== "all" && task.category !== selectedCategory) return false;

      // Filter by search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          task.title.toLowerCase().includes(query) ||
          (task.description && task.description.toLowerCase().includes(query))
        );
      }

      return true;
    });
  }, [tasks, activeTab, selectedCategory, searchQuery]);

  const taskCounts = useMemo(() => {
    const all = tasks.length;
    const pending = tasks.filter((task) => task.status === "open").length;
    const completed = tasks.filter((task) => task.status === "complete").length;
    return { all, pending, completed };
  }, [tasks]);

  const handleToggleTask = useCallback((task: Task) => {
    toggleTaskMutation.mutate({ id: task.id, status: task.status });
  }, [toggleTaskMutation]);

  const handleDeleteTask = useCallback((id: string) => {
    deleteTaskMutation.mutate(id);
  }, [deleteTaskMutation]);

  const isUrgent = (task: Task) => {
    if (!task.dueDate) return false;
    const dueDate = new Date(task.dueDate);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return dueDate <= tomorrow && task.status === "open";
  };

  const formatDueDate = (dueDate: Date | string | null) => {
    if (!dueDate) return null;
    const date = new Date(dueDate);
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return "Due Today";
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return "Due Tomorrow";
    } else if (date < today) {
      return "Overdue";
    } else {
      const diffTime = date.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return `Due in ${diffDays} day${diffDays === 1 ? '' : 's'}`;
    }
  };

  return (
    <div className="h-full w-full max-w-none mx-auto bg-gray-50 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-primary text-white safe-area-top">
        <div className="px-4 pt-4 pb-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 p-2 rounded-xl">
                <ListTodo className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">TaskMaster</h1>
                <p className="text-blue-100 text-sm">Stay organized, stay productive</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 p-2 rounded-xl transition-colors"
              >
                <Bell className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 p-2 rounded-xl transition-colors"
              >
                <UserCircle className="h-6 w-6" />
              </Button>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <div className="flex items-center justify-center mb-1">
                <ListTodo className="h-4 w-4 mr-1" />
                <span className="font-semibold">{taskCounts.all}</span>
              </div>
              <span className="text-xs text-blue-100">Total</span>
            </div>
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <div className="flex items-center justify-center mb-1">
                <Clock className="h-4 w-4 mr-1" />
                <span className="font-semibold">{taskCounts.pending}</span>
              </div>
              <span className="text-xs text-blue-100">Pending</span>
            </div>
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <div className="flex items-center justify-center mb-1">
                <CheckCircle2 className="h-4 w-4 mr-1" />
                <span className="font-semibold">{taskCounts.completed}</span>
              </div>
              <span className="text-xs text-blue-100">Done</span>
            </div>
          </div>
        </div>
      </header>

      {/* Search Bar */}
      <div className="px-4 pb-4 bg-primary">
        <div className="relative">
          <Input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white/90 backdrop-blur rounded-xl border-0 focus:ring-2 focus:ring-white focus:bg-white transition-all placeholder:text-gray-500"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
        </div>
      </div>

      {/* Tab Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex">
          <button
            onClick={() => setActiveTab("all")}
            className={`flex-1 py-4 px-4 text-center font-medium transition-all relative ${
              activeTab === "all"
                ? "text-primary bg-blue-50"
                : "text-gray-600 hover:text-primary hover:bg-gray-50"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <ListTodo className="h-4 w-4" />
              <span>All</span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                activeTab === "all" ? "bg-primary text-white" : "bg-gray-200 text-gray-700"
              }`}>
                {taskCounts.all}
              </span>
            </div>
            {activeTab === "all" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("pending")}
            className={`flex-1 py-4 px-4 text-center font-medium transition-all relative ${
              activeTab === "pending"
                ? "text-primary bg-blue-50"
                : "text-gray-600 hover:text-primary hover:bg-gray-50"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Clock className="h-4 w-4" />
              <span>Pending</span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                activeTab === "pending" ? "bg-accent text-white" : "bg-gray-200 text-gray-700"
              }`}>
                {taskCounts.pending}
              </span>
            </div>
            {activeTab === "pending" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("completed")}
            className={`flex-1 py-4 px-4 text-center font-medium transition-all relative ${
              activeTab === "completed"
                ? "text-primary bg-blue-50"
                : "text-gray-600 hover:text-primary hover:bg-gray-50"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              <span>Done</span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                activeTab === "completed" ? "bg-secondary text-white" : "bg-gray-200 text-gray-700"
              }`}>
                {taskCounts.completed}
              </span>
            </div>
            {activeTab === "completed" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
            )}
          </button>
        </div>
      </nav>

      {/* Task Filters */}
      <TaskFilters
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Task List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-20 safe-area-pb scrollable-content">
        {isLoading ? (
          <div className="space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
                <div className="animate-pulse">
                  <div className="flex items-center justify-between mb-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
                  </div>
                  <div className="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
                  <div className="flex gap-2">
                    <div className="h-6 bg-gray-200 rounded-full w-16"></div>
                    <div className="h-6 bg-gray-200 rounded-full w-20"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="p-8 text-center">
            <div className="mb-6">
              <div className="mx-auto w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                <ListTodo className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              {searchQuery || selectedCategory !== "all" 
                ? "No tasks match your filters" 
                : "Ready to get organized?"}
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              {searchQuery || selectedCategory !== "all"
                ? "Try adjusting your search or filter criteria to find what you're looking for."
                : "Create your first task and let our AI-powered categorization help you stay productive and organized."}
            </p>
            <Button
              onClick={() => setIsAddModalOpen(true)}
              className="px-8 py-4 bg-gradient-to-r from-primary to-blue-600 text-white rounded-xl font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              <Plus className="h-5 w-5 mr-2" />
              {searchQuery || selectedCategory !== "all" ? "Add New Task" : "Create Your First Task"}
            </Button>
          </div>
        ) : (
          <>
            {filteredTasks.length > 0 && (
              <div className="mb-4 p-3 bg-white rounded-xl border border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">
                    {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'} 
                    {searchQuery && ` matching "${searchQuery}"`}
                    {selectedCategory !== "all" && ` in ${selectedCategory}`}
                  </span>
                  <TrendingUp className="h-4 w-4 text-green-500" />
                </div>
              </div>
            )}
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                isUrgent={isUrgent(task)}
                formattedDueDate={formatDueDate(task.dueDate)}
                onToggle={() => handleToggleTask(task)}
                onDelete={() => handleDeleteTask(task.id)}
                isToggling={toggleTaskMutation.isPending}
                isDeleting={deleteTaskMutation.isPending}
              />
            ))}
          </>
        )}
      </div>

      {/* Floating Action Button */}
      <Button
        onClick={() => setIsAddModalOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-primary to-blue-600 text-white rounded-full shadow-xl hover:shadow-2xl hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-110 z-50 safe-area-bottom"
        size="icon"
      >
        <Plus className="h-6 w-6" />
      </Button>

      {/* Add Task Modal */}
      <AddTaskModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
}
