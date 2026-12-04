import { Hash } from "lucide-react";
import { useState } from "react";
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
import { useStreamedText } from "../Components/App/useStreamedText";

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
  const { content, loading, run } = useStreamedText("/api/ai/generate-blog-title");

  const onSubmitHandler = (e) => {
    e.preventDefault();
    run({ prompt: `Generate a blog title for the keyword ${input} in the category ${selectedCategory}` });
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
        <Prose follow={loading}>{content}</Prose>
      </OutputPanel>
    </ToolPage>
  );
};

export default BlogTitles;
