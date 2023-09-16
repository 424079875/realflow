import MarkdownRead from "@/components/Markdwon/MarkdownRead";
interface IProposalsContext {
  title: string;
  content: string;
}
const ProposalsContext = (props: IProposalsContext) => {
  const {title, content} = props;
  return (
    <div className="pt-5 pb-10 w-full overflow-hidden">
      <h1 className="mb-6 text-[34px] leading-[1.3em]">{title}</h1>
      <MarkdownRead markdown={content} />
    </div>
  );
};

export default ProposalsContext;
