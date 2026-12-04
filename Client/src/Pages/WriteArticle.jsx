import { SquarePen } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";
import { toast } from "react-hot-toast";
import api from "../../api/axios";
import {
  ChipGroup,
  CopyButton,
  Label,
  OutputPanel,
  Panel,
  Prose,
  SubmitButton,
  TextInput,
  ToolPage,
} from "../Components/App/ui";
import { errorMessage } from "../Components/App/errorMessage";

const articleLength = [
  { length: 800, text: "Short (500-800 words)", label: "Short (500–800 words)" },
  { length: 1200, text: "Medium (800-1200 words)", label: "Medium (800–1,200)" },
  { length: 1600, text: "Large (1200+ words)", label: "Long (1,200+)" },
];

const WriteArticle = () => {
  // The landing page can pass a topic and length: ?topic=...&length=1200
  const [params] = useSearchParams();
  const [selectedLength, setSelectedLength] = useState(
    articleLength.find((a) => String(a.length) === params.get("length")) || articleLength[0]
  );
  const [input, setInput] = useState(params.get("topic")?.slice(0, 200) || "");
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");
  const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const prompt = `Write an article about ${input} in ${selectedLength.text}`;
      const { data } = await api.post(
        `/api/ai/generate-article`,
        { prompt, length: selectedLength.length },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );
      if (data.success) setContent(data.content);
      else toast.error(data.message || "Something went wrong");
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolPage
      title="Write article"
      description="Give a topic and a length. You get a structured draft with headings."
      Icon={SquarePen}
    >
      <Panel as="form" onSubmit={onSubmitHandler}>
        <Label htmlFor="topic">Article topic</Label>
        <TextInput
          id="topic"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="The future of artificial intelligence"
          required
        />
        <ChipGroup
          legend="Length"
          name="length"
          value={selectedLength.length}
          onChange={(v) => setSelectedLength(articleLength.find((a) => a.length === v))}
          options={articleLength.map((a) => ({ value: a.length, label: a.label }))}
        />
        <SubmitButton loading={loading} Icon={SquarePen} loadingText="Writing your article…">
          Generate article
        </SubmitButton>
      </Panel>

      <OutputPanel
        title="Generated article"
        Icon={SquarePen}
        loading={loading}
        hasResult={!!content}
        empty="Enter a topic and press Generate article. Your draft appears here."
        actions={<CopyButton text={content} />}
      >
        <Prose>{content}</Prose>
      </OutputPanel>
    </ToolPage>
  );
};

export default WriteArticle;
