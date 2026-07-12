import Link from "next/link";

import { guides } from "@/data/guides";

const ContentGuides: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {guides.map((guide) => (
        <Link
          key={guide.title}
          href={guide.url}
          className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow"
        >
          <h3 className="text-xl font-semibold mb-2">{guide.title}</h3>
          <p className="text-foreground-accent text-base">{guide.description}</p>
          <span className="inline-block mt-4 text-secondary font-semibold">
            Read guide →
          </span>
        </Link>
      ))}
    </div>
  );
};

export default ContentGuides;
