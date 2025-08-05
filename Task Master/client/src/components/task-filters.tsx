import React from "react";
import { Button } from "@/components/ui/button";
import { Briefcase, GraduationCap, Home } from "lucide-react";

type CategoryType = "all" | "work" | "study" | "personal";

interface TaskFiltersProps {
  selectedCategory: CategoryType;
  onCategoryChange: (category: CategoryType) => void;
}

const categories = [
  { id: "all" as const, label: "All Categories", icon: null },
  { id: "work" as const, label: "Work", icon: Briefcase },
  { id: "study" as const, label: "Study", icon: GraduationCap },
  { id: "personal" as const, label: "Personal", icon: Home },
];

export function TaskFilters({ selectedCategory, onCategoryChange }: TaskFiltersProps) {
  return (
    <div className="px-4 py-4 bg-white border-b border-gray-100">
      <div className="flex space-x-3 overflow-x-auto pb-1">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.id;
          
          return (
            <Button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              variant={isSelected ? "default" : "outline"}
              size="sm"
              className={`px-4 py-2 text-sm rounded-2xl whitespace-nowrap transition-all duration-200 transform ${
                isSelected
                  ? "bg-primary text-white shadow-md scale-105"
                  : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-primary/10 hover:text-primary hover:border-primary/30"
              }`}
            >
              {Icon && <Icon className="w-4 h-4 mr-2" />}
              {category.label}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
