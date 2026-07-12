import Link from "next/link";
import { BsFillCheckCircleFill, BsStarFill } from "react-icons/bs";

import { Tool } from "@/data/tools";

interface Props {
  tool: Tool;
}

const ToolCard: React.FC<Props> = ({ tool }) => {
  const visitUrl = tool.affiliateUrl || tool.websiteUrl;

  return (
    <div className="w-full bg-white rounded-xl border border-gray-200 p-6 flex flex-col h-full">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <p className="text-sm text-secondary font-semibold mb-1">
            {tool.category}
          </p>
          <h3 className="text-2xl font-semibold">{tool.name}</h3>
        </div>
        <div className="flex items-center gap-1 text-sm font-semibold shrink-0">
          <BsStarFill className="text-primary w-4 h-4" />
          <span>{tool.rating.toFixed(1)}</span>
        </div>
      </div>

      <p className="text-foreground-accent mb-4 flex-1">{tool.description}</p>

      <div className="space-y-2 mb-5 text-sm">
        <p>
          <span className="font-semibold">Best for:</span>{" "}
          <span className="text-foreground-accent">
            {tool.bestFor.join(", ")}
          </span>
        </p>
        <p>
          <span className="font-semibold">Pricing:</span>{" "}
          <span className="text-foreground-accent">{tool.pricing}</span>
        </p>
        <p className="flex items-center gap-2">
          {tool.freeTrial ? (
            <>
              <BsFillCheckCircleFill className="h-4 w-4 text-secondary" />
              <span className="text-foreground-accent">Free trial available</span>
            </>
          ) : (
            <span className="text-foreground-accent">No free trial</span>
          )}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mt-auto">
        <Link
          href={`/tools/${tool.slug}`}
          className="text-center text-black bg-primary hover:bg-primary-accent px-5 py-2.5 rounded-full transition-colors"
        >
          View details
        </Link>
        <a
          href={visitUrl}
          target="_blank"
          rel="nofollow sponsored noopener"
          className="text-center bg-hero-background hover:bg-gray-200 px-5 py-2.5 rounded-full transition-colors"
        >
          Visit website
        </a>
      </div>
    </div>
  );
};

export default ToolCard;
