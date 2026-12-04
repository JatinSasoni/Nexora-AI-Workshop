import { useState } from "react";
import { Image } from "lucide-react";
import api from "../../api/axios";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/clerk-react";
import {
  ChipGroup,
  DownloadButton,
  Label,
  GeneratedImage,
  OutputPanel,
  Panel,
  SubmitButton,
  TextArea,
  Toggle,
  ToolPage,
} from "../Components/App/ui";
import { errorMessage } from "../Components/App/errorMessage";

// The old list had both "Realistic" and "Realistic style"; one is enough.
const imageStyle = [
  "Realistic style",
  "Ghibli style",
  "Anime style",
  "Cartoon style",
  "Fantasy style",
  "3D style",
  "Portrait style",
];

const GenerateImages = () => {
  const [selectedStyle, setSelectedStyle] = useState(imageStyle[0]);
  const [input, setInput] = useState("");
  const [publish, setPublish] = useState(false);
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");
  const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setContent("");
      setLoading(true);
      const prompt = `Generate an image of ${input} in the style ${selectedStyle}`;
      const { data } = await api.post(
        `/api/ai/generate-image`,
        { prompt, publish },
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
      premium
      title="Generate image"
      description="Describe a scene and choose a style. Premium plan."
      Icon={Image}
    >
      <Panel as="form" onSubmit={onSubmitHandler}>
        <Label htmlFor="prompt">Describe your image</Label>
        <TextArea
          id="prompt"
          rows={4}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="A lighthouse on a cliff at dusk, waves below"
          required
        />
        <ChipGroup
          legend="Style"
          name="style"
          value={selectedStyle}
          onChange={setSelectedStyle}
          options={imageStyle.map((s) => ({ value: s, label: s.replace(" style", "") }))}
        />
        <Toggle checked={publish} onChange={setPublish}>
          Make this image public in Community
        </Toggle>
        <SubmitButton loading={loading} Icon={Image} loadingText="Painting your image…">
          Generate image
        </SubmitButton>
      </Panel>

      <OutputPanel
        title="Generated image"
        Icon={Image}
        loading={loading}
        hasResult={loading || !!content}
        busyLabel={null}
        empty="Describe an image and press Generate image. It appears here."
        actions={<DownloadButton url={content} name={input} />}
      >
        <GeneratedImage src={content} alt={input} loading={loading} expectedMs={14000} label="Generating image" />
      </OutputPanel>
    </ToolPage>
  );
};

export default GenerateImages;
