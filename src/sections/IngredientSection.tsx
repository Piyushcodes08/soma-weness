import React from "react";
import { ArrowRight, Leaf } from "lucide-react";
import { ingredients } from "../data/mockData";
import { useApp } from "../context/AppContext";

export const IngredientSection: React.FC = () => {
  const { setSelectedCategory, setSelectedConcern } = useApp();

  const handleIngredientClick = (ingName: string) => {
    // Map ingredient name to a relevant category filter
    let catFilter = "";
    if (ingName.includes("Magnesium")) catFilter = "pain-relief";
    else if (ingName.includes("Epsom")) catFilter = "muscle-care";
    else if (ingName.includes("Lavender")) catFilter = "sleep-routine";
    else if (ingName.includes("Eucalyptus")) catFilter = "nasal-comfort";
    else if (ingName.includes("Peppermint")) catFilter = "pain-relief";
    else if (ingName.includes("Colloidal")) catFilter = "skin-health";

    if (catFilter) {
      setSelectedCategory(catFilter);
      setSelectedConcern(null);
    }

    const element = document.getElementById("shop-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="shop-by-ingredient" className="py-16 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
            <Leaf className="w-3.5 h-3.5 text-emerald-700" />
            <span>Botanical Integrity</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 font-display tracking-tight">
            Shop by Active Biological Ingredient
          </h2>
          <p className="text-xs text-gray-500 mt-2">
            No synthetic fillers. Every formulation is built around clinical concentrations of naturally bioavailable, therapeutic compounds proven to interact safely with human tissue.
          </p>
        </div>

        {/* 4 Column Grid for Desktop, scrollable horizontal on mobile */}
        <div className="flex overflow-x-auto pb-4 gap-4 md:grid md:grid-cols-4 md:pb-0 scrollbar-hide snap-x">
          {ingredients.map((ing) => (
            <div
              key={ing.id}
              onClick={() => handleIngredientClick(ing.name)}
              className="snap-center flex-shrink-0 w-64 md:w-auto bg-white rounded-3xl border border-gray-100 p-5 hover:border-gray-300 hover:shadow-md transition-all duration-300 group cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Image Aspect */}
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-gray-100 bg-gray-50 relative">
                  <div className="absolute inset-0 bg-emerald-950/5 z-10" />
                  <img
                    src={ing.image}
                    alt={ing.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                  />
                </div>

                {/* Info Text */}
                <div className="space-y-1.5">
                  <h3 className="text-xs font-extrabold text-gray-950 group-hover:text-emerald-700 transition-colors">
                    {ing.name}
                  </h3>
                  <p className="text-[10px] text-gray-500 leading-relaxed font-medium min-h-[36px]">
                    {ing.primaryBenefit}
                  </p>
                </div>
              </div>

              {/* Timing Badge & Link */}
              <div className="pt-4 mt-4 border-t border-gray-50 flex items-center justify-between text-[10px] font-bold">
                <span className="text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                  {ing.suitableRoutine}
                </span>
                <span className="text-gray-400 group-hover:text-emerald-700 flex items-center gap-0.5 transition-colors uppercase font-extrabold">
                  <span>Solutions</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
