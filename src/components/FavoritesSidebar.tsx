import { Course } from "@/types/course";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Heart } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface FavoritesSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: Course[];
  onRemoveFavorite: (courseId: string) => void;
}

export const FavoritesSidebar = ({ isOpen, onClose, favorites, onRemoveFavorite }: FavoritesSidebarProps) => {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 fill-current text-destructive" />
            Mis Favoritos
          </SheetTitle>
          <SheetDescription>
            {favorites.length === 0
              ? "No tienes cursos favoritos aún"
              : `${favorites.length} curso${favorites.length !== 1 ? "s" : ""} guardado${
                  favorites.length !== 1 ? "s" : ""
                }`}
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-120px)] mt-6">
          <div className="space-y-4 pr-4">
            {favorites.length === 0 ? (
              <div className="text-center text-muted-foreground py-8">
                <Heart className="h-12 w-12 mx-auto mb-2 opacity-20" />
                <p>Empieza a guardar tus cursos favoritos</p>
              </div>
            ) : (
              favorites.map((course) => (
                <div
                  key={course.id}
                  className="border rounded-lg p-4 space-y-3 bg-card hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-sm line-clamp-2">{course.title}</h4>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 shrink-0 text-destructive hover:text-destructive/80"
                      onClick={() => onRemoveFavorite(course.id)}
                    >
                      <Heart className="h-4 w-4 fill-current" />
                    </Button>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="outline" className="text-xs">
                      {course.platform}
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      {course.level}
                    </Badge>
                  </div>

                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full"
                    onClick={() => window.open(course.url, "_blank")}
                  >
                    Abrir curso
                    <ExternalLink className="ml-2 h-3.5 w-3.5" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};
