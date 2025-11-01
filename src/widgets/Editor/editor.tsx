import { Editor } from '@tinymce/tinymce-react';


export const WysiwygEditor = ({ field, initialContent }: {field: any; initialContent:any;}) => {
  return (
    <>
      <Editor
        apiKey={process.env.NEXT_PUBLIC_EDITOR_API_KEY}
        initialValue={initialContent}
        init={{
          height: 500,
          menubar: true,
          statusbar: false,
          plugins: [
            'advlist autolink lists link image',
            'charmap print preview anchor help',
            'searchreplace visualblocks code',
            'insertdatetime media table paste wordcount'
          ],
          toolbar:
            'undo redo | formatselect | bold italic | \
      alignleft aligncenter alignright | \
      bullist numlist outdent indent | help'
        }}
        onEditorChange={(content, editor) => {
          field.onChange(content);
        }}
      />
    </>
  );
};
