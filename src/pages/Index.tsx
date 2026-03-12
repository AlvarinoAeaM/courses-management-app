import { useState, useMemo, useEffect } from "react";
import { Course } from "@/types/course";
import { mockCourses } from "@/data/mockCourses";
import { SearchBar } from "@/components/SearchBar";
import { FilterBar } from "@/components/FilterBar";
import { CourseCard } from "@/components/CourseCard";
import { FavoritesSidebar } from "@/components/FavoritesSidebar";
import { Button } from "@/components/ui/button";
import { Heart, GraduationCap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTechnologies, setSelectedTechnologies] = useState<string[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isFavoritesSidebarOpen, setIsFavoritesSidebarOpen] = useState(false);
  const { toast } = useToast();

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem("favorites");
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleTechnology = (tech: string) => {
    setSelectedTechnologies((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform) ? prev.filter((p) => p !== platform) : [...prev, platform]
    );
  };

  const toggleLevel = (level: string) => {
    setSelectedLevels((prev) => (prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]));
  };

  const clearAllFilters = () => {
    setSelectedTechnologies([]);
    setSelectedPlatforms([]);
    setSelectedLevels([]);
  };

  const toggleFavorite = (courseId: string) => {
    setFavorites((prev) => {
      const isAdding = !prev.includes(courseId);
      const newFavorites = isAdding ? [...prev, courseId] : prev.filter((id) => id !== courseId);

      toast({
        title: isAdding ? "Agregado a favoritos" : "Eliminado de favoritos",
        description: isAdding
          ? "El curso se guardó en tu lista de favoritos"
          : "El curso se eliminó de tu lista",
      });

      return newFavorites;
    });
  };

  const filteredCourses = useMemo(() => {
    return mockCourses.filter((course) => {
      // Search query filter
      const matchesSearch =
        searchQuery === "" ||
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.technology.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));

      // Technology filter
      const matchesTechnology =
        selectedTechnologies.length === 0 ||
        selectedTechnologies.some((tech) => course.technology.includes(tech));

      // Platform filter
      const matchesPlatform = selectedPlatforms.length === 0 || selectedPlatforms.includes(course.platform);

      // Level filter
      const matchesLevel = selectedLevels.length === 0 || selectedLevels.includes(course.level);

      return matchesSearch && matchesTechnology && matchesPlatform && matchesLevel;
    });
  }, [searchQuery, selectedTechnologies, selectedPlatforms, selectedLevels]);

  const favoriteCourses = useMemo(() => {
    return mockCourses.filter((course) => favorites.includes(course.id));
  }, [favorites]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-16 px-4 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center space-y-4 mb-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <GraduationCap className="h-12 w-12 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Data Learning Hub
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Descubre cursos gratuitos de análisis de datos: Python, SQL, Power BI, Excel y más
            </p>
          </div>

          <SearchBar value={searchQuery} onChange={setSearchQuery} />

          <div className="flex justify-center gap-4 mt-6">
            <Button
              variant="outline"
              onClick={() => setIsFavoritesSidebarOpen(true)}
              className="shadow-sm"
            >
              <Heart className={`mr-2 h-4 w-4 ${favorites.length > 0 ? "fill-current text-destructive" : ""}`} />
              Favoritos ({favorites.length})
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-4 bg-card border rounded-lg p-6 shadow-sm">
                <h2 className="text-lg font-semibold mb-4">Filtros</h2>
                <FilterBar
                  selectedTechnologies={selectedTechnologies}
                  selectedPlatforms={selectedPlatforms}
                  selectedLevels={selectedLevels}
                  onTechnologyToggle={toggleTechnology}
                  onPlatformToggle={togglePlatform}
                  onLevelToggle={toggleLevel}
                  onClearAll={clearAllFilters}
                />
              </div>
            </aside>

            {/* Courses Grid */}
            <div className="lg:col-span-3">
              <div className="mb-4">
                <p className="text-sm text-muted-foreground">
                  Mostrando {filteredCourses.length} curso{filteredCourses.length !== 1 ? "s" : ""}
                </p>
              </div>

              {filteredCourses.length === 0 ? (
                <div className="text-center py-16">
                  <GraduationCap className="h-16 w-16 mx-auto mb-4 text-muted-foreground/20" />
                  <h3 className="text-xl font-semibold mb-2">No se encontraron cursos</h3>
                  <p className="text-muted-foreground mb-4">
                    Intenta ajustar tus filtros o búsqueda
                  </p>
                  <Button variant="outline" onClick={clearAllFilters}>
                    Limpiar filtros
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredCourses.map((course) => (
                    <CourseCard
                      key={course.id}
                      course={course}
                      isFavorite={favorites.includes(course.id)}
                      onToggleFavorite={toggleFavorite}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Favorites Sidebar */}
      <FavoritesSidebar
        isOpen={isFavoritesSidebarOpen}
        onClose={() => setIsFavoritesSidebarOpen(false)}
        favorites={favoriteCourses}
        onRemoveFavorite={toggleFavorite}
      />
    </div>
  );
};

export default Index;
