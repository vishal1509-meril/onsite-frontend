import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { File } from "lucide-react";

const PopUp = ({ onClose }: { onClose: () => void }) => {
  const [visible, setVisible] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 3);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFiles([...selectedFiles, ...Array.from(e.target.files)]);
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const formatFileSize = (size: number) => `${(size / 1024).toFixed(0)}kb`;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30">
      <div
        className={`bg-white border-2 p-4 relative flex flex-col min-w-[500px] min-h-[53vh] rounded-[25px] pb-2 z-50
          transition-all duration-300 ease-in-out transform
          ${visible ? "opacity-100 scale-100" : "opacity-0 scale-95"}
        `}
      >
        <div className="absolute right-3 top-3" onClick={handleClose}>
          <Image
            src="/close.svg"
            alt="Close"
            height={20}
            width={20}
            className="cursor-pointer"
          />
        </div>
        <div className="w-full p-6 h-full bg-white rounded-[25px]">
          <div className="p-6 w-full h-full bg-[#DFE5F84A] border-dashed rounded-[10px] border-2 border-[#2D5EF6]">
            <div className="w-full h-full pt-2">
              <div className="flex justify-center">
                <Image
                  src="/upload.svg"
                  width={45}
                  height={45}
                  alt="UploadLogo"
                />
              </div>
              <div className="flex flex-col pt-6">
                <p className="flex justify-center">
                  Drag your file(s) to start uploading
                </p>
                <div className="w-full flex justify-center items-center py-3">
                  <span className="h-[2px] w-[40%] bg-gray-200"></span>
                  <span className="w-[10%] px-1 text-gray-400">OR</span>
                  <span className="h-[2px] w-[40%] bg-gray-200"></span>
                </div>
              </div>
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={handleBrowseClick}
                  className="bg-white text-[#1849D6] font-bold border border-[#1849D6] rounded-md p-1 cursor-pointer"
                >
                  Browse files
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  hidden
                  onChange={handleFileSelect}
                />
              </div>
              <div className="mt-5 space-y-3 max-h-[200px] overflow-y-auto">
                {selectedFiles.map((file, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 bg-white border rounded-md shadow-sm"
                  >
                    <div className="flex items-center space-x-2">
                      <File/>
                      <div>
                        <p className="text-sm">{file.name}</p>
                        <p className="text-xs text-gray-400">
                          {formatFileSize(file.size)}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        setSelectedFiles((prev) =>
                          prev.filter((_, i) => i !== idx)
                        )
                      }
                      className="text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              {/* Upload button */}
              {/* <div className="mt-5 flex justify-center">
                <button className="bg-[#3FD16F] px-6 py-2 rounded-md text-white font-semibold hover:bg-green-600 transition">
                  Upload
                </button>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopUp;
