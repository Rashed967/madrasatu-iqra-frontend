import { BookOpen, GraduationCap, Menu, Search, Users } from 'lucide-react';

import { Button } from '@/shared/ui/button';
import { Card, CardContent } from '@/shared/ui/card';
import { latestCourses, navItems, popularCourses } from '@/features/home/data/home-data';

export const HomePage = () => {
  return (
    <div className="bg-[#efefef] text-slate-900">
      <header className="relative min-h-[92vh] bg-cover bg-center" style={{ backgroundImage: "linear-gradient(rgba(15,65,35,0.7), rgba(15,65,35,0.65)), url('https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1800&q=80')" }}>
        <div className="mx-auto max-w-6xl px-4 pt-8">
          <nav className="flex items-center bg-white shadow-md">
            <div className="flex items-center gap-3 px-4 py-5 md:min-w-72">
              <GraduationCap className="h-8 w-8 text-orange-500" />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Arabic Institute</p>
                <p className="font-serif text-2xl font-bold">Iqra Arabic Madrasa</p>
              </div>
            </div>
            <div className="ml-auto hidden items-stretch md:flex">
              {navItems.map((item, index) => (
                <button
                  key={item}
                  className={`px-5 text-sm font-semibold transition ${index === 0 ? 'bg-orange-500 text-white' : 'text-slate-700 hover:bg-slate-100'}`}
                >
                  {item}
                </button>
              ))}
              <button className="bg-[#bab082] px-6 text-white">
                <Search className="h-5 w-5" />
              </button>
            </div>
            <button className="ml-auto p-5 md:hidden">
              <Menu className="h-6 w-6" />
            </button>
          </nav>

          <div className="grid items-end gap-8 pb-10 pt-16 md:grid-cols-2 md:pt-24">
            <div className="space-y-7 text-white">
              <h1 className="font-serif text-4xl font-bold uppercase leading-tight md:text-6xl">
                Education is the key to your success
              </h1>
              <p className="max-w-xl text-lg text-slate-100">
                Islamic and modern learning together for a brighter future. Join a caring academic
                environment where every student grows in faith, knowledge, and character.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button variant="outline" size="lg">Learn More</Button>
                <Button size="lg" className="bg-orange-500 text-white hover:bg-orange-600">Apply Now</Button>
              </div>
            </div>
            <div className="hidden justify-self-end md:block">
              <img
                src="https://images.unsplash.com/photo-1573497019236-17f8177b81e8?auto=format&fit=crop&w=800&q=80"
                alt="Teacher"
                className="h-[570px] w-[420px] object-cover object-top"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="mb-10 text-center">
          <h2 className="font-serif text-5xl font-bold">Courses In Our Madrasa</h2>
          <p className="mt-2 text-2xl text-[#b8b08e]">Check our main courses and coachings</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {popularCourses.map((course) => (
            <Card key={course.title} className="overflow-hidden bg-[#f5f5f5]">
              <img src={course.image} alt={course.title} className="h-52 w-full object-cover" />
              <CardContent className="space-y-4">
                <h3 className="text-3xl font-bold uppercase">{course.title}</h3>
                <p className="text-lg text-slate-600">{course.description}</p>
                <button className="font-semibold uppercase text-orange-500">Apply Now ›</button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-[linear-gradient(rgba(0,0,0,.62),rgba(0,0,0,.62)),url('https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center px-4 py-20 text-white">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="font-serif text-5xl font-bold">Search For Courses</h2>
          <p className="mt-3 text-2xl">Fill the fields to seek for courses</p>
          <div className="mt-10 grid gap-4 md:grid-cols-5">
            {['Category', 'Duration', 'Level', 'Location', 'Keywords'].map((item) => (
              <div key={item} className="rounded-md bg-white px-5 py-4 text-left text-slate-500">
                {item}
              </div>
            ))}
          </div>
          <Button className="mt-8 bg-orange-500 text-white hover:bg-orange-600">Search</Button>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:grid-cols-2">
        <img
          src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1000&q=80"
          alt="Students"
          className="h-full min-h-[370px] w-full object-cover"
        />
        <div>
          <h2 className="font-serif text-5xl font-bold">Why Choose Us?</h2>
          <p className="mt-5 text-xl leading-relaxed text-slate-600">
            We blend authentic Islamic studies with practical life skills. Our structured curriculum,
            experienced faculty and positive student culture help learners excel academically and spiritually.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              { icon: <Users className="h-7 w-7" />, title: 'Experienced Faculty' },
              { icon: <BookOpen className="h-7 w-7" />, title: 'Popular Courses' },
              { icon: <GraduationCap className="h-7 w-7" />, title: 'Guaranteed Career' },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-white">
                  {item.icon}
                </div>
                <p className="mt-4 text-lg font-medium">{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <h2 className="font-serif text-5xl font-bold">Latest Courses</h2>
            <p className="mt-2 text-2xl text-[#b8b08e]">Check our featured courses</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {latestCourses.map((course) => (
              <Card key={course.title} className="overflow-hidden bg-[#f5f5f5]">
                <img src={course.image} alt={course.title} className="h-56 w-full object-cover" />
                <CardContent className="space-y-3">
                  <p className="text-sm font-semibold uppercase tracking-wide text-orange-500">{course.category}</p>
                  <h3 className="font-serif text-4xl">{course.title}</h3>
                  <p className="text-lg text-slate-600">{course.description}</p>
                  <p className="pt-2 text-lg font-semibold">Course duration: 3 Yr</p>
                  <p className="text-lg font-semibold">Degree Level: Master&apos;s Degree</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
