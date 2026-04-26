import { useEffect, useState } from "react";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import Typography from "@mui/material/Typography";
import { PostCard } from "./PostCard";
import type { Post, PostsState } from "../types/post";

export function DataFetcher() {
  const [posts, setPosts] = useState<PostsState>({
    loading: true,
    data: [],
    error: null,
  });

  useEffect(() => {
    const fetchPosts = async (): Promise<void> => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=6");

        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }

        const data: Post[] = await response.json();

        setPosts({
          loading: false,
          data,
          error: null,
        });
      } catch (error) {
        setPosts({
          loading: false,
          data: [],
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    };

    fetchPosts();
  }, []);

  if (posts.loading) {
    return (
      <Container sx={{ textAlign: "center", marginTop: 6 }}>
        <CircularProgress />
      </Container>
    );
  }

  if (posts.error) {
    return (
      <Container sx={{ marginTop: 4 }}>
        <Alert severity="error">{posts.error}</Alert>
      </Container>
    );
  }

  return (
    <Container sx={{ marginTop: 4 }}>
      <Typography variant="h4" gutterBottom>
        Latest Posts
      </Typography>

      <Grid container spacing={3}>
        {posts.data.map((post) => (
          <Grid item xs={12} sm={6} md={4} key={post.id}>
            <PostCard post={post} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}