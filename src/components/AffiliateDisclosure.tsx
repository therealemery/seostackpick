import { AFFILIATE_DISCLOSURE } from "@/data/guides";

interface Props {
  className?: string;
}

const AffiliateDisclosure: React.FC<Props> = ({ className = "" }) => {
  return (
    <p
      className={`text-sm text-gray-500 border-l-4 border-primary pl-4 py-2 ${className}`}
    >
      {AFFILIATE_DISCLOSURE}
    </p>
  );
};

export default AffiliateDisclosure;
