import APIResponse from "@/lib/classes/APIResponse";
import {
  getEventSettings,
  SignupOverride,
  updateEventSettings,
} from "@/lib/server/event-settings";
import {
  isSignupLeadMinutes,
  isWeeklySchedule,
  MAX_SIGNUP_LEAD_MINUTES,
  WeeklySchedule,
} from "@/lib/time";
import { isAdmin } from "@/lib/session";

const SETTINGS_DOC = "toa-8man-speed-settings";

export async function GET() {
  try {
    const settings = await getEventSettings(SETTINGS_DOC);

    return APIResponse.success("Settings found", {
      status: settings.status,
      phase: settings.phase,
      override: settings.override,
      nextRunTime: settings.nextRunTime?.toISOString() || null,
      weeklySchedule: settings.weeklySchedule,
      signupLeadMinutes: settings.signupLeadMinutes,
    });
  } catch (err) {
    console.error(err);
    return APIResponse.error("Internal Server Error", 500);
  }
}

export async function PUT(req: Request) {
  try {
    const isUserAdmin = await isAdmin();

    if (!isUserAdmin) {
      return APIResponse.error("Unauthorized", 401);
    }

    const body = await req.json();
    const { override, nextRunTime, weeklySchedule, signupLeadMinutes } = body;

    let signupOverride: SignupOverride | null;
    if (override === "open" || override === "closed") {
      signupOverride = override;
    } else if (
      override === "auto" ||
      override === null ||
      override === undefined
    ) {
      signupOverride = null;
    } else {
      return APIResponse.error("Invalid override");
    }

    let schedule: WeeklySchedule | null | undefined = undefined;
    if (weeklySchedule !== undefined) {
      if (weeklySchedule === null) {
        schedule = null;
      } else if (isWeeklySchedule(weeklySchedule)) {
        schedule = weeklySchedule;
      } else {
        return APIResponse.error("Invalid weeklySchedule");
      }
    }

    let leadMinutes: number | undefined = undefined;
    if (signupLeadMinutes !== undefined && signupLeadMinutes !== null) {
      if (!isSignupLeadMinutes(signupLeadMinutes)) {
        return APIResponse.error(
          `signupLeadMinutes must be a whole number between 0 and ${MAX_SIGNUP_LEAD_MINUTES}`,
        );
      }
      leadMinutes = signupLeadMinutes;
    }

    await updateEventSettings(SETTINGS_DOC, {
      override: signupOverride,
      nextRunTime: nextRunTime ? new Date(nextRunTime) : null,
      weeklySchedule: schedule,
      signupLeadMinutes: leadMinutes,
    });

    return APIResponse.success("Settings updated");
  } catch (err) {
    console.error(err);
    return APIResponse.error("Internal Server Error", 500);
  }
}
