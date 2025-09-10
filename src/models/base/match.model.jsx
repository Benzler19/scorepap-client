import { BaseFetch } from "../main-model"
export default class MatchModel extends BaseFetch {
  getMatchBy = (data) =>
    this.authFetch({
      url: "match/getMatchBy",
      method: "POST",
      body: JSON.stringify(data),
    })
  getMatchById = (data) =>
    this.authFetch({
      url: "match/getMatchById",
      method: "POST",
      body: JSON.stringify(data),
    })
  insertMatch = (data) =>
    this.authFetch({
      url: "match/insertMatch",
      method: "POST",
      body: JSON.stringify(data),
    })
  updateMatchById = (data) =>
    this.authFetch({
      url: "match/updateMatchById",
      method: "POST",
      body: JSON.stringify(data),
    })
  deleteMatchById = (data) =>
    this.authFetch({
      url: "match/deleteMatchById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
