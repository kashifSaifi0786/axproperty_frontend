import dayjs from "dayjs";
import { clearQuery } from "../store/reducers/query";
import { clearAdvanceSearch } from "../store/reducers/queryData";
import { saveAs } from "file-saver";

export const formatDate = (date) => {
  return dayjs(date).format("DD/MM/YYYY");
};
export const formatTime = (date) => {
  return dayjs(date).format("hh:mm A");
};

export const closeQuery = (dispatch) => {
  dispatch(clearQuery());
  dispatch(clearAdvanceSearch());
};

export const downloadFile = (url) => {
  saveAs(url);
};

export const teamUsers = (teams = [], users = []) => {
  return users.filter((user) => {
    let InTeam = false;
    teams.forEach((team) => {
      if (team.srManager?._id === user._id) {
        InTeam = true;
        return true;
      } else if (team.manager?._id === user._id) {
        InTeam = true;
        return true;
      } else if (team.assistantManager?._id === user._id) {
        InTeam = true;
        return true;
      } else if (team.teamLead?._id === user._id) {
        InTeam = true;
        return true;
      } else if (team.agents && team.agents.length > 0) {
        team.agents.forEach((agent) => {
          if (agent._id === user._id) {
            InTeam = true;
            return true;
          }
        });
      }
    });

    if (InTeam) {
      return true;
    }
    return false;
  });
};

export const checkInTeam = (teams = [], user) => {
  let InTeam = false;
  const team = teams.filter((team) => {
    if (team.srManager?._id === user?._id) {
      InTeam = true;
      return true;
    } else if (team.manager?._id === user?._id) {
      InTeam = true;
      return true;
    } else if (team.assistantManager?._id === user?._id) {
      InTeam = true;
      return true;
    } else if (team.teamLead?._id === user?._id) {
      InTeam = true;
      return true;
    } else if (team.agents && team.agents?.length > 0) {
      team.agents?.forEach((ag) => {
        if (ag._id === user?._id) {
          InTeam = true;
          return true;
        }
      });
    }

    if (InTeam) {
      return true;
    }
    return false;
  });

  return team[0] || {};
};

export const jsonSort = (array = [], key) => {
  if (array) {
    return array.sort((a, b) => {
      if (a[key] < b[key]) {
        return 1;
      }
      if (a[key] > b[key]) {
        return -1;
      }
      return 0;
    });
  }

  return [];
};
