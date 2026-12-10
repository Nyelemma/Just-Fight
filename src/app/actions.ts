"use server";

import { createSupabase } from "@/lib/supabase";

export type ActionResult = { ok: boolean; message: string };

function required(value: FormDataEntryValue | null, label: string) {
  const text = typeof value === "string" ? value.trim() : "";
  if (!text) throw new Error(`${label} is required.`);
  return text;
}

function optional(value: FormDataEntryValue | null) {
  return (typeof value === "string" ? value.trim() : "") || null;
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function failure(error: unknown, fallback: string): ActionResult {
  return { ok: false, message: error instanceof Error ? error.message : fallback };
}

export async function submitContact(formData: FormData): Promise<ActionResult> {
  try {
    const name = required(formData.get("name"), "Name");
    const email = required(formData.get("email"), "Email");
    const phone = optional(formData.get("phone"));
    const message = required(formData.get("message"), "Message");
    if (!isEmail(email)) throw new Error("Please enter a valid email address.");
    if (message.length > 1000) throw new Error("Message must be 1000 characters or fewer.");

    const { error } = await createSupabase()
      .from("enquiries")
      .insert({ name, email, phone, message, enquiry_type: "general" });
    if (error) throw new Error(error.message);
    return { ok: true, message: "Message sent. We'll be in touch soon." };
  } catch (error) {
    return failure(error, "Something went wrong. Please try again.");
  }
}

export async function submitEnquiry(formData: FormData): Promise<ActionResult> {
  try {
    const name = required(formData.get("name"), "Name");
    const email = required(formData.get("email"), "Email");
    const phone = optional(formData.get("phone"));
    const preferred_class = optional(formData.get("preferred_class"));
    const message = optional(formData.get("message"));
    const enquiry_type = optional(formData.get("enquiry_type")) ?? "trial";
    if (!isEmail(email)) throw new Error("Please enter a valid email address.");

    const { error } = await createSupabase()
      .from("enquiries")
      .insert({ name, email, phone, preferred_class, message, enquiry_type, status: "new" });
    if (error) throw new Error(error.message);
    return { ok: true, message: "Enquiry sent. We'll confirm your spot shortly." };
  } catch (error) {
    return failure(error, "Couldn't send enquiry. Please try again.");
  }
}

const MAX_UPLOAD = 10 * 1024 * 1024;

export async function submitChildRegistration(formData: FormData): Promise<ActionResult> {
  try {
    const childFirstName = required(formData.get("childFirstName"), "Child first name");
    const childLastName = required(formData.get("childLastName"), "Child last name");
    const childDob = required(formData.get("childDob"), "Date of birth");
    const parentName = required(formData.get("parentName"), "Parent name");
    const parentEmail = required(formData.get("parentEmail"), "Parent email");
    const parentPhone = required(formData.get("parentPhone"), "Parent phone");
    const parentRelationship = required(formData.get("parentRelationship"), "Relationship");
    const signature = required(formData.get("signature"), "Signature");
    const waiver = formData.get("waiver");
    const childPhoto = formData.get("childPhoto");
    const proofOfAge = formData.get("proofOfAge");

    if (waiver !== "on") throw new Error("You must agree to the waiver.");
    if (!isEmail(parentEmail)) throw new Error("Please enter a valid parent email address.");
    if (!(childPhoto instanceof File) || childPhoto.size === 0)
      throw new Error("Please upload a photo of your child.");
    if (!(proofOfAge instanceof File) || proofOfAge.size === 0)
      throw new Error("Please upload proof of age.");
    if (childPhoto.size > MAX_UPLOAD) throw new Error("Child photo must be under 10MB.");
    if (proofOfAge.size > MAX_UPLOAD) throw new Error("Proof file must be under 10MB.");

    const supabase = createSupabase();
    const stamp = Date.now();
    const slug = `${childFirstName}-${childLastName}`.toLowerCase().replace(/[^a-z0-9-]/g, "");
    const photoPath = `${slug}-${stamp}.${childPhoto.name.split(".").pop() || "jpg"}`;
    const proofPath = `${slug}-${stamp}.${proofOfAge.name.split(".").pop() || "jpg"}`;

    const [photoUpload, proofUpload] = await Promise.all([
      supabase.storage.from("kid-photos").upload(photoPath, childPhoto, { contentType: childPhoto.type }),
      supabase.storage.from("proof-of-age").upload(proofPath, proofOfAge, { contentType: proofOfAge.type }),
    ]);
    if (photoUpload.error) throw new Error(photoUpload.error.message);
    if (proofUpload.error) throw new Error(proofUpload.error.message);

    const { error } = await supabase.from("kids_registrations").insert({
      child_first_name: childFirstName,
      child_last_name: childLastName,
      child_dob: childDob,
      child_photo_path: photoPath,
      parent_name: parentName,
      parent_email: parentEmail,
      parent_phone: parentPhone,
      parent_relationship: parentRelationship,
      emergency_name: optional(formData.get("emergencyName")),
      emergency_phone: optional(formData.get("emergencyPhone")),
      medical_conditions: optional(formData.get("medical")),
      allergies: optional(formData.get("allergies")),
      proof_of_age_path: proofPath,
      waiver_signed: true,
      waiver_signature: signature,
    });
    if (error) throw new Error(error.message);
    return {
      ok: true,
      message: "Registration received. We'll review the details and get back to you.",
    };
  } catch (error) {
    return failure(error, "Something went wrong. Please try again.");
  }
}
