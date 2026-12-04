import { Eraser } from "lucide-react";
import { useState } from "react";
import api from "../../api/axios";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/clerk-react";
import {
  DownloadButton,
  FileDrop,
  Label,
  GeneratedImage,
  OutputPanel,
  Panel,
  SubmitButton,
  ToolPage,
} from "../Components/App/ui";
import { errorMessage } from "../Components/App/errorMessage";

// Transparent areas show as a checkerboard so the cut-out is visible.
const checker = {
  backgroundImage:
    "conic-gradient(rgb(255 255 255 / 0.06) 25%, transparent 0 50%, rgb(255 255 255 / 0.06) 0 75%, transparent 0)",
  backgroundSize: "20px 20px",
};

const RemoveBackground = () => {
  const [input, setInput] = useState(null);
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");
  const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!input) return toast.error("Choose an image first.");
    try {
      setContent("");
      setLoading(true);
      const formData = new FormData();
      formData.append("image", input);
      const { data } = await api.post(`/api/ai/remove-image-background`, formData, {
        headers: { Authorization: `Bearer ${await getToken()}` },
      });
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
      title="Remove background"
      description="Get the subject back on a transparent background. Premium plan."
      Icon={Eraser}
    >
      <Panel as="form" onSubmit={onSubmitHandler}>
        <Label htmlFor="image">Image</Label>
        <FileDrop
          id="image"
          accept="image/*"
          file={input}
          onFile={setInput}
          hint="JPG, PNG and other image formats"
          required
        />
        <SubmitButton loading={loading} Icon={Eraser} loadingText="Removing background…">
          Remove background
        </SubmitButton>
      </Panel>

      <OutputPanel
        title="Processed image"
        Icon={Eraser}
        loading={loading}
        hasResult={loading || !!content}
        busyLabel={null}
        empty="Upload an image and press Remove background. The cut-out appears here."
        actions={<DownloadButton url={content} name={`${input?.name?.replace(/\.[^.]+$/, "") || "image"}-no-background`} />}
      >
        <div className="rounded-xl overflow-hidden" style={checker}>
          <GeneratedImage
            src={content}
            alt="Image with the background removed"
            loading={loading}
            expectedMs={8000}
            label="Removing background"
            className="!bg-transparent"
          />
        </div>
      </OutputPanel>
    </ToolPage>
  );
};

export default RemoveBackground;
