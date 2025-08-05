import React from "react";
import { type Task } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Edit2, Trash2, Calendar, Briefcase, GraduationCap, Home, AlertTriangle, Check } from "lucide-react";

interface TaskCardProps {
  task: Task;
  isUrgent: boolean;
  formattedDueDate: string | null;
  onToggle: () => void;
  onDelete: () => void;
  isToggling: boolean;
  isDeleting: boolean;
}

const categoryIcons = {
  work: Briefcase,
  study: GraduationCap,
  personal: Home,
};

const categoryColors = {
  work: "bg-orange-100 text-orange-800",
  study: "bg-green-100 text-green-800",
  personal: "bg-blue-100 text-blue-800",
};

export function TaskCard({ 
  task, 
  isUrgent, 
  formattedDueDate, 
  onToggle, 
  onDelete, 
  isToggling, 
  isDeleting 
}: TaskCardProps) {
  const CategoryIcon = categoryIcons[(task.category || 'personal') as keyof typeof categoryIcons] || Home;
  const isCompleted = task.status === "complete";

  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-4 hover:shadow-lg transition-all duration-200 hover:scale-[1.02] ${isCompleted ? 'opacity-75 bg-gray-50' : ''}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-3">
            <Checkbox
              checked={isCompleted}
              onCheckedChange={onToggle}
              disabled={isToggling}
              className="w-5 h-5 text-primary rounded border-gray-300 focus:ring-primary"
            />
            <span className={`px-2 py-1 text-xs rounded-full font-medium ${categoryColors[(task.category || 'personal') as keyof typeof categoryColors]}`}>
              <CategoryIcon className="w-3 h-3 mr-1 inline" />
              {(task.category || 'personal').charAt(0).toUpperCase() + (task.category || 'personal').slice(1)}
            </span>
            {isUrgent && (
              <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full font-medium">
                <AlertTriangle className="w-3 h-3 mr-1 inline" />
                Urgent
              </span>
            )}
            {isCompleted && (
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
                <Check className="w-3 h-3 mr-1 inline" />
                Completed
              </span>
            )}
          </div>
          <h3 className={`font-semibold text-gray-900 mb-1 ${isCompleted ? 'line-through' : ''}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className={`text-gray-600 text-sm mb-3 ${isCompleted ? 'line-through' : ''}`}>
              {task.description}
            </p>
          )}
          {formattedDueDate && (
            <div className="flex items-center text-sm text-gray-500">
              <Calendar className="w-4 h-4 mr-2" />
              <span className={`${isUrgent && !isCompleted ? 'text-red-600 font-medium' : ''}`}>
                {formattedDueDate}
              </span>
            </div>
          )}
        </div>
        <div className="flex flex-col space-y-2 ml-3">
          <Button
            variant="ghost"
            size="sm"
            className="p-2 text-gray-400 hover:text-primary hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Edit2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onDelete}
            disabled={isDeleting}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
