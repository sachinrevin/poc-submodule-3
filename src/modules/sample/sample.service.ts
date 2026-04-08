import { Injectable } from '@nestjs/common';
import { AxiosHelper } from '../../common/helpers/axios.helper';

@Injectable()
export class SampleService {
  constructor(private readonly axiosHelper: AxiosHelper) {}

  getHealth() {
    return {
      service: 'poc-submodule-3',
      status: 'ok',
      timestamp: new Date().toISOString()
    };
  }

  getUsers() {
    return {
      service: 'poc-submodule-3',
      users: [
        { id: 1, name: 'Project 3 Erin' },
        { id: 2, name: 'Project 3 Frank' }
      ]
    };
  }

  async getData() {
    const remoteSample = await this.axiosHelper.getSampleData('https://jsonplaceholder.typicode.com/todos/3');

    return {
      service: 'poc-submodule-3',
      source: 'axios-helper',
      remoteSample
    };
  }
}
