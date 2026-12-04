import { useAuth } from "@clerk/clerk-react";
import { Hash } from "lucide-react";
import { useState } from "react";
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

const blogCategories = [
  "General",
  "Technology",
  "Business",
  "Health",
  "Lifestyle",
  "Education",
  "Travel",
  "Food",
];

const BlogTitles = () => {
  const [selectedCategory, setSelectedCategory] = useState(blogCategories[0]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");
  const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const prompt = `Generate a blog title for the keyword ${input} in the category ${selectedCategory}`;
      const { data } = await api.post(
        `/api/ai/generate-blog-title`,
        { prompt },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );
      if (data.success) setContent(data.content);
      else toast.error(data.message);
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolPage
      title="Blog titles"
      description="Pick a keyword and a category to get a list of title options."
      Icon={Hash}
    >
      <Panel as="form" onSubmit={onSubmitHandler}>
        <Label htmlFor="keyword">Keyword</Label>
        <TextInput
          id="keyword"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. productivity"
          required
        />
        <ChipGroup
          legend="Category"
          name="category"
          value={selectedCategory}
          onChange={setSelectedCategory}
          options={blogCategories}
        />
        <SubmitButton loading={loading} Icon={Hash} loadingText="Finding titles…">
          Generate titles
        </SubmitButton>
      </Panel>

      <OutputPanel
        title="Generated titles"
        Icon={Hash}
        loading={loading}
        hasResult={!!content}
        empty="Enter a keyword and press Generate titles. Your options appear here."
        actions={<CopyButton text={content} />}
      >
        <Prose>{content}</Prose>
      </OutputPanel>
    </ToolPage>
  );
};

export default BlogTitles;
