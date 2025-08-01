export default async function UserProfile({ params }: any) {
  return (
    <div>
      <p>
        profile page
        <span className="p-2 ml-2 rounded bg-orange-400 text-black ">
          {params.id}
        </span>
      </p>
    </div>
  );
}
