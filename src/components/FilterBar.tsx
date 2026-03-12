import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface FilterBarProps {
  selectedTechnologies: string[];
  selectedPlatforms: string[];
  selectedLevels: string[];
  onTechnologyToggle: (tech: string) => void;
  onPlatformToggle: (platform: string) => void;
  onLevelToggle: (level: string) => void;
  onClearAll: () => void;
}

const technologies = ["Python", "SQL", "Power BI", "Excel", "Tableau", "Machine Learning", "Big Data"];
const platforms = ["Coursera", "edX", "Udemy", "DataCamp", "YouTube"];
const levels = ["Básico", "Intermedio", "Avanzado"];

export const FilterBar = ({
  selectedTechnologies,
  selectedPlatforms,
  selectedLevels,
  onTechnologyToggle,
  onPlatformToggle,
  onLevelToggle,
  onClearAll,
}: FilterBarProps) => {
  const hasActiveFilters =
    selectedTechnologies.length > 0 || selectedPlatforms.length > 0 || selectedLevels.length > 0;

  return (
    <div className="space-y-4">
      {/* Technologies */}
      <div>
        <h3 className="text-sm font-semibold mb-2 text-foreground">Tecnologías</h3>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <Badge
              key={tech}
              variant={selectedTechnologies.includes(tech) ? "default" : "outline"}
              className="cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => onTechnologyToggle(tech)}
            >
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      {/* Platforms */}
      <div>
        <h3 className="text-sm font-semibold mb-2 text-foreground">Plataformas</h3>
        <div className="flex flex-wrap gap-2">
          {platforms.map((platform) => (
            <Badge
              key={platform}
              variant={selectedPlatforms.includes(platform) ? "default" : "outline"}
              className="cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => onPlatformToggle(platform)}
            >
              {platform}
            </Badge>
          ))}
        </div>
      </div>

      {/* Levels */}
      <div>
        <h3 className="text-sm font-semibold mb-2 text-foreground">Nivel</h3>
        <div className="flex flex-wrap gap-2">
          {levels.map((level) => (
            <Badge
              key={level}
              variant={selectedLevels.includes(level) ? "default" : "outline"}
              className="cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => onLevelToggle(level)}
            >
              {level}
            </Badge>
          ))}
        </div>
      </div>

      {/* Clear All */}
      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4 mr-1" />
          Limpiar filtros
        </Button>
      )}
    </div>
  );
};
