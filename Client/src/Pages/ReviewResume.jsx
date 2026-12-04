import { FileText } from "lucide-react";
import { useState } from "react";
import api from "../../api/axios";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/clerk-react";
import {
  CopyButton,
  FileDrop,
  Label,
  OutputPanel,
  Panel,
  Prose,
  SubmitButton,
  ToolPage,
} from "../Components/App/ui";
import { errorMessage } from "../Components/App/errorMessage";

const MAX_BYTES = 5 * 1024 * 1024;

const ReviewResume = () => {
  const [input, setInput] = useState(null);
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");
  const { getToken } = useAuth();

  const pickFile = (file) => {
    if (file.type !== "application/pdf") return toast.error("Upload a PDF file.");
    if (file.size > MAX_BYTES) return toast.error("That PDF is over 5 MB. Try a smaller file.");
    setInput(file);
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!input) return toast.error("Choose your resume first.");
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("resume", input);
      const { data } = await api.post(`/api/ai/resume-review`, formData, {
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
      title="Review resume"
      description="Get notes on strengths, weaknesses and what to change. Premium plan."
      Icon={FileText}
    >
      <Panel as="form" onSubmit={onSubmitHandler}>
        <Label htmlFor="resume">Resume</Label>
        <FileDrop
          id="resume"
          accept="application/pdf"
          file={input}
          onFile={pickFile}
          hint="PDF only, up to 5 MB"
          required
        />
        <SubmitButton loading={loading} Icon={FileText} loadingText="Reading your resume…">
          Review resume
        </SubmitButton>
      </Panel>

      <OutputPanel
        title="Analysis"
        Icon={FileText}
        loading={loading}
        hasResult={!!content}
        empty="Upload your resume and press Review resume. The notes appear here."
        actions={<CopyButton text={content} />}
      >
        <Prose>{content}</Prose>
      </OutputPanel>
    </ToolPage>
  );
};

export default ReviewResume;
