import type { AnyFieldApi } from "@tanstack/react-form";

export const FieldError = ({ field }: { field: AnyFieldApi }) => {
  return (
    <div className="flex flex-col gap-1">
      {field.errors.map((error, index) => {
        return (
          <div key={index.toString()} className="flex flex-row items-center">
            <p className="font-poppins text-start text-xs text-red-600">{error.message}</p>
          </div>
        );
      })}
    </div>
  );
};
