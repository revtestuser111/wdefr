"use server";

import { z } from "zod";
import { addComment, toggleRelation } from "@/lib/db";

const idSchema = z.string().min(1).max(40);
const commentSchema = z.object({ postId: idSchema, body: z.string().trim().min(1).max(280) });

export async function toggleLike(postId: string) { toggleRelation("likes", "u1", idSchema.parse(postId)); }
export async function toggleSave(postId: string) { toggleRelation("saves", "u1", idSchema.parse(postId)); }
export async function toggleFollow(userId: string) { toggleRelation("follows", "u1", idSchema.parse(userId)); }
export async function createComment(formData: FormData) { const input = commentSchema.parse({ postId: formData.get("postId"), body: formData.get("body") }); addComment(input.postId, input.body); }
