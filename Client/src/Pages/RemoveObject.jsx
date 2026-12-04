import { Scissors } from "lucide-react";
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
  TextInput,
  ToolPage,
} from "../Components/App/ui";
import { errorMessage } from "../Components/App/errorMessage";

const RemoveObject = () => {
  const [input, setInput] = useState(null);
  const [object, setObject] = useState("");
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");
  const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!input) return toast.error("Choose an image first.");
    if (object.trim().split(/\s+/).length > 1) {
      return toast.error("Name one object only, such as “watch”.");
    }
    try {
      setContent("");
      setLoading(true);
      const formData = new FormData();
      formData.append("image", input);
      formData.append("object", object.trim());
      const { data } = await api.post(`/api/ai/remove-image-object`, formData, {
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
      title="Remove object"
      description="Name one object in a photo and it is removed and filled in. Premium plan."
      Icon={Scissors}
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
        <div className="mt-6">
          <Label htmlFor="object" hint="One word">Object to remove</Label>
          <TextInput
            id="object"
            type="text"
            value={object}
            onChange={(e) => setObject(e.target.value)}
            placeholder="e.g. watch"
            required
          />
        </div>
        <SubmitButton loading={loading} Icon={Scissors} loadingText="Removing object…">
          Remove object
        </SubmitButton>
      </Panel>

      <OutputPanel
        title="Processed image"
        Icon={Scissors}
        loading={loading}
        hasResult={loading || !!content}
        busyLabel={null}
        empty="Upload an image, name the object and press Remove object. The result appears here."
        actions={<DownloadButton url={content} name={`${input?.name?.replace(/\.[^.]+$/, "") || "image"}-without-${object}`} />}
      >
        <GeneratedImage src={content} alt={`Image with the ${object} removed`} loading={loading} expectedMs={12000} label={`Removing ${object || "object"}`} />
      </OutputPanel>
    </ToolPage>
  );
};

export default RemoveObject;
