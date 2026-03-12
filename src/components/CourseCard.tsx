import { Course } from "@/types/course";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Heart, Star, Users, Clock } from "lucide-react";

interface CourseCardProps {
  course: Course;
  isFavorite: boolean;
  onToggleFavorite: (courseId: string) => void;
}

export const CourseCard = ({ course, isFavorite, onToggleFavorite }: CourseCardProps) => {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-card/80 to-card border-border/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1 flex-1">
            <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
              {course.title}
            </CardTitle>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="text-xs">
                {course.platform}
              </Badge>
              <Badge
                variant={
                  course.level === "Básico"
                    ? "default"
                    : course.level === "Intermedio"
                    ? "secondary"
                    : "outline"
                }
                className="text-xs"
              >
                {course.level}
              </Badge>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onToggleFavorite(course.id)}
            className={isFavorite ? "text-destructive hover:text-destructive/80" : "hover:text-destructive"}
          >
            <Heart className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`} />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <CardDescription className="text-sm line-clamp-3">{course.description}</CardDescription>

        <div className="flex flex-wrap gap-1.5">
          {course.technology.map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs font-normal">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          {course.duration && (
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              <span>{course.duration}</span>
            </div>
          )}
          {course.rating && (
            <div className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-current text-yellow-500" />
              <span>{course.rating}</span>
            </div>
          )}
          {course.enrollments && (
            <div className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              <span>{course.enrollments}</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter>
        <Button
          className="w-full group-hover:shadow-md transition-all"
          onClick={() => window.open(course.url, "_blank")}
        >
          Ver curso
          <ExternalLink className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
};
