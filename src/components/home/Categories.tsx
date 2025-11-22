import React from 'react';
import { Card, CardContent } from '../ui/Card';
import { categories } from '../../data/mockData';

export const Categories: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Choose Your <span className="text-amber-500">Adventure Style</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            From thrilling mountain treks to immersive cultural experiences, 
            find the perfect adventure that matches your travel style.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <Card
              key={category.id}
              hover
              className="group text-center p-6 bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-300"
            >
              <CardContent className="p-0">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">
                  {category.name}
                </h3>
                <p className="text-sm text-slate-600">
                  {category.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};