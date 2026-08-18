import profileData from "@/data/profile.json";

export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto p-8 md:p-12 lg:p-16 flex flex-col gap-12">
      <h1 className="text-4xl font-bold font-heading">About Me</h1>
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold font-heading">Bio</h2>
        <p className="text-zinc-500 whitespace-pre-wrap leading-relaxed">{profileData.bio}</p>
      </section>
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold font-heading">Education</h2>
        <p className="text-zinc-500">{profileData.education.degree} ({profileData.education.status})</p>
      </section>
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold font-heading">Availability</h2>
        <p className="text-zinc-500">{profileData.availability}</p>
      </section>
    </main>
  );
}
