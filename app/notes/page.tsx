import CreateNoteButton from "../components/common/create_note_button";
import LogoutButton from "../components/common/logout_button";
import DisplayAllNotes from "../components/notes/display_all_notes";

export default function Notes() {
  return (
    <div className="relative">
      <div className="w-screen h-screen flex flex-col overflow-auto">
        <header className="w-full flex justify-between items-center px-4 py-2 border-b border-black">
          <h1 className="font-bold">Shared Notes</h1>
          <LogoutButton />
        </header>
        <div className="absolute bottom-5 right-8">
          <CreateNoteButton />
        </div>
        <DisplayAllNotes />
      </div>
    </div>
  );
}
